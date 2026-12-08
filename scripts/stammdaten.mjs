// Erzeugt web/src/stammdaten/einheiten.ts und dienststellen.ts aus den
// Vokabularen des Erfassungsbogens (Repository wattnpapa/bos-vokabulare).
//
// Aufruf:  node scripts/stammdaten.mjs <Pfad zu bos-vokabulare>
//
// Die Vokabulare sind TypeScript mit Bezug auf @bos/eeb-format. Hier werden
// sie nur übersetzt und mit einem Ersatz für die wenigen Aufzählungen geladen,
// die die Tabellen beim Laden brauchen.

import { execSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const quelle = resolve(process.argv[2] ?? "../bos-vokabulare");
const wurzel = join(dirname(fileURLToPath(import.meta.url)), "..");
const ziel = join(wurzel, "web", "src", "stammdaten");

const arbeit = mkdtempSync(join(tmpdir(), "stammdaten-"));
try {
    writeFileSync(join(arbeit, "package.json"), JSON.stringify({ type: "module" }));
    for (const datei of readdirSync(join(quelle, "src")).filter(name => name.endsWith(".ts") && !name.endsWith(".test.ts"))) {
        const js = ts.transpileModule(readFileSync(join(quelle, "src", datei), "utf8"), {
            compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
        }).outputText;
        writeFileSync(join(arbeit, datei.replace(/\.ts$/, ".js")), js);
    }
    const format = join(arbeit, "node_modules", "@bos", "eeb-format");
    mkdirSync(format, { recursive: true });
    writeFileSync(join(format, "package.json"), JSON.stringify({ name: "@bos/eeb-format", type: "module", main: "index.js" }));
    writeFileSync(join(format, "index.js"), [
        "export const StaerkeRolle = { FUEHRER: 'f', UNTERFUEHRER: 'u', MANNSCHAFT: 'm' };",
        "export const OrganisationsTyp = { THW: 1 };",
        "export const Fahrerlaubnis = {}; export const Geschlecht = {}; export const Ernaehrung = {};"
    ].join("\n"));

    const lade = name => import(pathToFileURL(join(arbeit, `${name}.js`)).href);
    const { THW_EINHEITSTYPEN, THW_FAHRZEUGTYPEN } = await lade("thw");
    const { THW_STAN_PERSONAL } = await lade("thw-stan-personal");
    const { THW_STAN_FAHRZEUGE } = await lade("thw-stan-fahrzeuge");
    const { THW_ORTSVERBAENDE } = await lade("thw-ov");
    const { THW_OV_REGIONALSTRUKTUR, THW_REGIONALSTELLEN_KONTAKT, THW_LANDESVERBAENDE_KONTAKT } = await lade("thw-ov-regionalstruktur");

    let stand = "";
    try {
        stand = execSync("git log -1 --format=%h,\\ %cs", { cwd: quelle }).toString().trim();
    } catch {
        stand = "unbekannt";
    }
    const kopf = `// ERZEUGT von scripts/stammdaten.mjs, nicht von Hand ändern.\n// Quelle: wattnpapa/bos-vokabulare (${stand}), die Stammdaten von erfassungsbogen.app.\n\n`;
    const text = wert => JSON.stringify(wert);

    // ---- Einheiten ----
    const fahrzeugtyp = new Map(THW_FAHRZEUGTYPEN.map(typ => [typ.code, typ]));
    const einheiten = THW_EINHEITSTYPEN.map(typ => {
        const plaetze = THW_STAN_PERSONAL[typ.code];
        const staerke = plaetze && ["f", "u", "m"].map(rolle => plaetze.filter(p => p.staerkeRolle === rolle).reduce((summe, p) => summe + p.anzahl, 0));
        const fahrzeuge = (THW_STAN_FAHRZEUGE[typ.code] ?? []).map(eintrag => {
            const name = eintrag.typ.freitext ?? fahrzeugtyp.get(eintrag.typ.code)?.kurz;
            if (!name) {
                throw new Error(`Fahrzeugtyp ${eintrag.typ.code} unbekannt (Einheit ${typ.kurz})`);
            }
            return eintrag.anzahl > 1 ? `${eintrag.anzahl} ${name}` : name;
        });
        return `    { code: ${typ.code}, kurz: ${text(typ.kurz)}, name: ${text(typ.name)}, stan: ${text(typ.stanNr ?? "")}`
            + (staerke ? `, staerke: [${staerke.join(", ")}]` : "")
            + (fahrzeuge.length ? `, fahrzeuge: [${fahrzeuge.map(text).join(", ")}]` : "") + " }";
    });
    writeFileSync(join(ziel, "einheiten.ts"), `${kopf}/** Ein Einheitstyp des THW nach StAN. */
export interface Einheitstyp {
    readonly code: number;
    /** Kurzform, z. B. „FGr WP (A)“. */
    readonly kurz: string;
    /** Ausgeschrieben, z. B. „Fachgruppe Wasserschaden/Pumpen (A)“. */
    readonly name: string;
    /** Nummer der StAN. */
    readonly stan: string;
    /** Sollstärke Führer / Unterführer / Helfer; fehlt, wo die StAN keine feste Stärke nennt. */
    readonly staerke?: readonly [number, number, number];
    /** Fahrzeuge und Anhänger nach StAN, in Kurzform. */
    readonly fahrzeuge?: readonly string[];
}

export const EINHEITEN: readonly Einheitstyp[] = [
${einheiten.join(",\n")}
];
`);

    // ---- Dienststellen ----
    const lv = Object.entries(THW_LANDESVERBAENDE_KONTAKT).map(([name, k]) =>
        `    { name: ${text(name)}, kurz: ${text(k.kurz)}, telefon: ${text(k.telefon)}, email: ${text(k.email)} }`);
    const lvZuRst = new Map(Object.values(THW_OV_REGIONALSTRUKTUR).map(eintrag => [eintrag.regionalstelle, eintrag.landesverband]));
    const rst = Object.entries(THW_REGIONALSTELLEN_KONTAKT).map(([name, k]) => {
        if (!lvZuRst.has(name)) {
            throw new Error(`Regionalstelle ${name} ohne Landesverband`);
        }
        return `    { name: ${text(name)}, kurz: ${text(k.kurz)}, telefon: ${text(k.telefon)}, email: ${text(k.email)}, landesverband: ${text(lvZuRst.get(name))} }`;
    });
    const ov = THW_ORTSVERBAENDE.map(eintrag => {
        const struktur = THW_OV_REGIONALSTRUKTUR[eintrag.name];
        if (!struktur) {
            throw new Error(`Ortsverband ${eintrag.name} ohne Regionalstelle`);
        }
        return `    { name: ${text(eintrag.name)}, kurz: ${text(eintrag.kurz)}, telefon: ${text(eintrag.telefon)}, email: ${text(eintrag.email)}, regionalstelle: ${text(struktur.regionalstelle)} }`;
    });
    writeFileSync(join(ziel, "dienststellen.ts"), `${kopf}/** Eine Dienststelle des THW mit Kürzel und Erreichbarkeit. */
export interface Dienststelle {
    readonly name: string;
    readonly kurz: string;
    readonly telefon: string;
    readonly email: string;
}

export interface Regionalstelle extends Dienststelle {
    readonly landesverband: string;
}

export interface Ortsverband extends Dienststelle {
    readonly regionalstelle: string;
}

export const LANDESVERBAENDE: readonly Dienststelle[] = [
${lv.join(",\n")}
];

export const REGIONALSTELLEN: readonly Regionalstelle[] = [
${rst.join(",\n")}
];

export const ORTSVERBAENDE: readonly Ortsverband[] = [
${ov.join(",\n")}
];
`);
    console.log(`${einheiten.length} Einheitstypen, ${lv.length} Landesverbände, ${rst.length} Regionalstellen, ${ov.length} Ortsverbände -> ${ziel}`);
} finally {
    rmSync(arbeit, { recursive: true, force: true });
}
