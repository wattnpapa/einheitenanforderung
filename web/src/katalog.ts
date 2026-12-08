import { AUFGABEN, type Stufe } from "./stammdaten/aufgaben.js";
import { EINHEITEN } from "./stammdaten/einheiten.js";
import { NDS_EINHEITEN } from "./stammdaten/nds2017.js";
import { WEITERE_EINHEITEN } from "./stammdaten/weitere.js";

// Ein Katalog über alle Stammdaten: Einheiten des THW (StAN), des
// Einsatzkonzepts Katastrophenschutz Niedersachsen 2017 und die aus den
// Beispielbögen des Erfassungsbogens abgeleiteten Einheiten anderer
// Organisationen. Dazu die Suche nach Fähigkeiten für THW und Niedersachsen.

export const HERKUNFT_THW = "THW";
export const HERKUNFT_NDS = "Einsatzkonzept Niedersachsen 2017";

export interface KatalogEinheit {
    name: string;
    herkunft: string;
    /** Führer, Unterführer, Mannschaft. */
    staerke?: readonly [number, number, number];
    fahrzeuge: readonly string[];
    /** StAN-Nummer, Fachdienst, Fundstelle oder Kurzbeschreibung. */
    zusatz: string;
    /** Text für die Spalte „Einheit“ der Anforderung, ausgeschrieben mit Herkunft. */
    bezeichnung: string;
}

export const STUFEN: Readonly<Record<Stufe, string>> = { 1: "Kernaufgabe", 2: "Weitere Aufgabe", 3: "Grundbefähigung" };

export interface Faehigkeit {
    name: string;
    beschreibung: string;
    herkunft: string;
    /** Passende Einheiten; `stufe` nur beim THW. */
    einheiten: readonly { einheit: KatalogEinheit; stufe?: Stufe }[];
}

const thwNachCode = new Map<number, KatalogEinheit>();
const thw: KatalogEinheit[] = EINHEITEN.map(typ => {
    const einheit: KatalogEinheit = {
        name: typ.name, herkunft: HERKUNFT_THW, fahrzeuge: typ.fahrzeuge ?? [],
        zusatz: [typ.kurz, typ.stan ? `StAN ${typ.stan}` : ""].filter(Boolean).join(", "),
        bezeichnung: `${typ.name} (THW${typ.stan ? `, StAN ${typ.stan}` : ""})`,
        ...(typ.staerke ? { staerke: typ.staerke } : {})
    };
    thwNachCode.set(typ.code, einheit);
    return einheit;
});

const nds: KatalogEinheit[] = NDS_EINHEITEN.map(typ => ({
    name: typ.name, herkunft: HERKUNFT_NDS, fahrzeuge: typ.fahrzeuge, zusatz: typ.wert ?? "",
    bezeichnung: `${typ.name} (${HERKUNFT_NDS})`,
    ...(typ.staerke ? { staerke: typ.staerke } : {})
}));

const weitere: KatalogEinheit[] = WEITERE_EINHEITEN.map(typ => ({
    name: typ.name, herkunft: typ.gruppe, fahrzeuge: typ.fahrzeuge, staerke: typ.staerke,
    zusatz: [typ.fachdienst, typ.quelle].filter(Boolean).join(", "),
    bezeichnung: `${typ.name} (${typ.gruppe})`
}));

export const KATALOG: readonly KatalogEinheit[] = [...thw, ...nds, ...weitere];

/** Alle Herkünfte in der Reihenfolge des Katalogs. */
export const HERKUENFTE: readonly string[] = [...new Set(KATALOG.map(einheit => einheit.herkunft))];

const thwFaehigkeiten: Faehigkeit[] = AUFGABEN.map(aufgabe => ({
    name: aufgabe.name, beschreibung: aufgabe.beschreibung, herkunft: HERKUNFT_THW,
    einheiten: Object.entries(aufgabe.einheiten)
        .flatMap(([code, stufe]) => {
            const einheit = thwNachCode.get(Number(code));
            return einheit ? [{ einheit, stufe }] : [];
        })
        .sort((a, b) => a.stufe - b.stufe || a.einheit.name.localeCompare(b.einheit.name, "de"))
}));

const ndsFaehigkeiten: Faehigkeit[] = (() => {
    const nachName = new Map<string, KatalogEinheit[]>();
    NDS_EINHEITEN.forEach((typ, index) => {
        for (const faehigkeit of typ.faehigkeiten) {
            nachName.set(faehigkeit, [...nachName.get(faehigkeit) ?? [], nds[index] as KatalogEinheit]);
        }
    });
    return [...nachName].map(([name, einheiten]) => ({ name, beschreibung: "", herkunft: HERKUNFT_NDS, einheiten: einheiten.map(einheit => ({ einheit })) }));
})();

export const FAEHIGKEITEN: readonly Faehigkeit[] = [...thwFaehigkeiten, ...ndsFaehigkeiten];

/** Kleinschreibung ohne Umlaut-Unterschiede, damit „loesch“ auch „Lösch“ findet. */
export function normal(text: string): string {
    return text.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
}

function passt(suchtext: string, ...texte: readonly string[]): boolean {
    const heuhaufen = normal(texte.join(" "));
    return normal(suchtext).split(/\s+/).filter(Boolean).every(wort => heuhaufen.includes(wort));
}

/** Einheiten, die alle Suchwörter in Name, Zusatz oder Fahrzeugen tragen; `herkunft` leer heißt alle. */
export function sucheEinheiten(suchtext: string, herkunft = ""): KatalogEinheit[] {
    return KATALOG.filter(einheit => (herkunft === "" || einheit.herkunft === herkunft)
        && passt(suchtext, einheit.name, einheit.zusatz, einheit.fahrzeuge.join(" "), einheit.herkunft));
}

/** Fähigkeiten, die alle Suchwörter in Name oder Beschreibung tragen; Treffer im Namen zuerst. */
export function sucheFaehigkeiten(suchtext: string): Faehigkeit[] {
    if (suchtext.trim() === "") {
        return [];
    }
    return FAEHIGKEITEN.filter(faehigkeit => passt(suchtext, faehigkeit.name, faehigkeit.beschreibung))
        .sort((a, b) => Number(passt(suchtext, b.name)) - Number(passt(suchtext, a.name)));
}

/** Stärke als „0/2/7/9“. */
export function staerkeText(staerke: readonly [number, number, number] | undefined): string {
    return staerke ? `${staerke.join("/")}/${staerke[0] + staerke[1] + staerke[2]}` : "";
}
