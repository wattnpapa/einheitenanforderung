// Leitet aus den Beispielbögen des Erfassungsbogens die Einheitentypen anderer
// Organisationen ab: Bezeichnung, Stärke (Führer/Unterführer/Mannschaft) und
// Fahrzeuge. Aufruf: node scripts/einheiten-weitere.mjs <Pfad zum Erfassungsbogen-Repo>
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const wurzel = process.argv[2];
if (!wurzel || !existsSync(join(wurzel, "examples"))) {
    console.error("Aufruf: node scripts/einheiten-weitere.mjs <Pfad zum Erfassungsbogen-Repo>");
    process.exit(1);
}
const beispiele = join(wurzel, "examples");

const LAENDER = {
    "badenwuerttemberg": "Baden-Württemberg", "bayern": "Bayern", "berlin": "Berlin", "brandenburg": "Brandenburg",
    "hessen": "Hessen", "mecklenburg-vorpommern": "Mecklenburg-Vorpommern", "niedersachsen": "Niedersachsen",
    "nordrhein-westfalen": "Nordrhein-Westfalen", "rheinland-pfalz": "Rheinland-Pfalz", "saarland": "Saarland",
    "sachsen": "Sachsen", "thueringen": "Thüringen"
};
const ORDNER = { asb: "ASB", bbk: "Bund (BBK)", bundeswehr: "Bundeswehr", dlrg: "DLRG", drk: "DRK", juh: "JUH", mhd: "MHD" };

/** Fachdienst und Quelle je Datei aus der Tabelle der README im Ordner. */
function tabelle(ordner) {
    const datei = join(ordner, "README.md");
    const ergebnis = new Map();
    if (!existsSync(datei)) {
        return ergebnis;
    }
    let kopf = null;
    for (const zeile of readFileSync(datei, "utf8").split("\n")) {
        if (!zeile.startsWith("|")) {
            kopf = null;
            continue;
        }
        const zellen = zeile.split("|").slice(1, -1).map(zelle => zelle.trim());
        if (!kopf) {
            kopf = zellen.map(zelle => zelle.toLowerCase());
            continue;
        }
        if (zellen.every(zelle => /^:?-+:?$/.test(zelle))) {
            continue;
        }
        const wert = name => zellen[kopf.indexOf(name)] ?? "";
        const name = wert("datei").replace(/[`\[\]]/g, "").replace(/\(.*\)$/, "").trim();
        const fundstelle = kopf.find(titel => titel.startsWith("fundstelle"));
        const quelle = wert("quelle") || (fundstelle ? `${fundstelle.replace("fundstelle ", "")} ${wert(fundstelle)}`.replace(/^nds\. fwvo/, "Nds. FwVO") : "");
        if (name) {
            ergebnis.set(name.replace(/\.json$/, ""), { fachdienst: wert("fachdienst"), quelle });
        }
    }
    return ergebnis;
}

function lies(ordner, gruppe) {
    const zusatz = tabelle(ordner);
    const liste = [];
    for (const datei of readdirSync(ordner).filter(name => name.endsWith(".json")).sort()) {
        const bogen = JSON.parse(readFileSync(join(ordner, datei), "utf8"));
        const name = bogen.einheit?.einheitsTyp?.freitext?.trim();
        if (!name) {
            continue;
        }
        const zaehle = rolle => (bogen.personal ?? []).filter(person => person.staerkeRolle === rolle).length;
        const fahrzeuge = new Map();
        for (const fahrzeug of bogen.fahrzeuge ?? []) {
            const typ = fahrzeug.typ?.freitext?.trim();
            if (typ) {
                fahrzeuge.set(typ, (fahrzeuge.get(typ) ?? 0) + 1);
            }
        }
        const info = zusatz.get(datei.replace(/\.json$/, "")) ?? {};
        liste.push({
            gruppe, name,
            ...(info.fachdienst ? { fachdienst: info.fachdienst } : {}),
            staerke: [zaehle(2), zaehle(1), zaehle(0)],
            fahrzeuge: [...fahrzeuge].map(([typ, anzahl]) => anzahl > 1 ? `${anzahl} ${typ}` : typ),
            ...(info.quelle ? { quelle: info.quelle } : {})
        });
    }
    return liste;
}

const alle = [];
for (const [ordner, land] of Object.entries(LAENDER)) {
    alle.push(...lies(join(beispiele, "katastrophenschutz", ordner), `Katastrophenschutz ${land}`));
}
alle.push(...lies(join(beispiele, "feuerwehr", "niedersachsen"), "Feuerwehr Niedersachsen"));
for (const [ordner, name] of Object.entries(ORDNER)) {
    const pfad = join(beispiele, ordner);
    if (existsSync(pfad)) {
        alle.push(...lies(pfad, name));
        for (const unter of readdirSync(pfad, { withFileTypes: true }).filter(eintrag => eintrag.isDirectory())) {
            alle.push(...lies(join(pfad, unter.name), name));
        }
    }
}
// Je Gruppe jede Bezeichnung nur einmal.
const gesehen = new Set();
const einheiten = alle.filter(einheit => {
    const schluessel = `${einheit.gruppe}|${einheit.name}`;
    return gesehen.has(schluessel) ? false : (gesehen.add(schluessel), true);
});

writeFileSync("web/src/stammdaten/weitere.ts", `// Erzeugt von scripts/einheiten-weitere.mjs aus den Beispielbögen des
// Erfassungsbogens. Nicht von Hand ändern.

export interface WeitereEinheit {
    /** Herkunft, z. B. „Katastrophenschutz Niedersachsen“. */
    gruppe: string;
    name: string;
    fachdienst?: string;
    /** Führer, Unterführer, Mannschaft. */
    staerke: readonly [number, number, number];
    fahrzeuge: readonly string[];
    quelle?: string;
}

export const WEITERE_EINHEITEN: readonly WeitereEinheit[] = ${JSON.stringify(einheiten, null, 4)};
`);
const zahl = {};
for (const einheit of einheiten) {
    zahl[einheit.gruppe] = (zahl[einheit.gruppe] ?? 0) + 1;
}
console.log(einheiten.length, "Einheiten", zahl);
