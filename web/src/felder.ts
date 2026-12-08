import type { AnforderungDaten, Position } from "../../src/index.js";

// Felder der Maske, Prüfliste nach den Grundsätzen für die Anforderung von
// Kräften und Mitteln, und die Folgeanforderung. Ohne DOM, damit es sich
// testen lässt.

/** Alle Textfelder einer Anforderung, in der Reihenfolge des Vordrucks. */
export const TEXTFELDER = [
    "nummer", "art", "thema", "prioritaet", "status", "datum", "uhrzeit",
    "anArt", "anName", "anEmpfaenger", "anTelefon", "anEmail",
    "durchArt", "durchName", "durchBearbeiter", "durchFunktion", "durchKuerzel", "durchTelefon", "durchEmail",
    "bedarfstraeger", "bedarfSachbearbeiter", "bedarfTelefon", "bedarfEmail",
    "lage", "auftrag", "faehigkeiten", "ressourcenart",
    "einsatzort", "einsatzbeginnDatum", "einsatzbeginnUhrzeit", "eintreffenAb", "eintreffenBis", "einsatzdauer",
    "auflagen", "namentlich", "verbleib", "logistik",
    "einsatzstrukturArt", "einsatzstrukturName", "einsatzstrukturTelefon", "einsatzstrukturEmail",
    "behoerdenstrukturArt", "behoerdenstrukturName", "behoerdenstrukturTelefon", "behoerdenstrukturEmail",
    "fuehrung",
    "meldungBisDatum", "meldungBisUhrzeit", "meldungBei", "meldungAnsprechpartner", "meldungAdresse", "meldungTelefon", "meldungEmail",
    "rueckmeldungBis", "rueckmeldungAn",
    "verfasser", "abgesandtAn", "abgesandtAm", "abgesandtDurch"
] as const satisfies readonly (keyof AnforderungDaten)[];

export type Textfeld = typeof TEXTFELDER[number];

const POSITIONSFELDER = ["anzahl", "einheit", "aufgabe"] as const;

/** Höchstzahl der Positionen, damit ein präparierter Link die Maske nicht flutet. */
export const HOECHSTENS_POSITIONEN = 100;

function positionMitInhalt(position: Position): boolean {
    return POSITIONSFELDER.some(feld => (position[feld] ?? "").trim() !== "");
}

/** Nur bekannte Felder mit Inhalt; alles Fremde fällt weg. */
export function bereinige(roh: Readonly<Record<string, unknown>>): AnforderungDaten {
    const daten: AnforderungDaten = {};
    for (const feld of TEXTFELDER) {
        const wert = roh[feld];
        if (typeof wert === "string" && wert.trim() !== "") {
            daten[feld] = wert;
        }
    }
    if (Array.isArray(roh["positionen"])) {
        const positionen: Position[] = [];
        for (const eintrag of roh["positionen"].slice(0, HOECHSTENS_POSITIONEN) as unknown[]) {
            if (typeof eintrag !== "object" || eintrag === null) {
                continue;
            }
            const position: Position = {};
            for (const feld of POSITIONSFELDER) {
                const wert = (eintrag as Record<string, unknown>)[feld];
                if (typeof wert === "string" && wert.trim() !== "") {
                    position[feld] = wert;
                }
            }
            if (positionMitInhalt(position)) {
                positionen.push(position);
            }
        }
        if (positionen.length > 0) {
            daten.positionen = positionen;
        }
    }
    if (roh["uebung"] === true) {
        daten.uebung = true;
    }
    return daten;
}

export function hatInhalt(daten: AnforderungDaten): boolean {
    return Object.keys(bereinige(daten as Record<string, unknown>)).length > 0;
}

// ---- Prüfliste ---------------------------------------------------------------

export interface Pruefpunkt {
    /** „fehlt“: Angabe ist leer. „hinweis“: Angabe ist da, verdient aber einen zweiten Blick. */
    art: "fehlt" | "hinweis";
    text: string;
    /** Feld der Maske, zu dem der Punkt springt. */
    feld: Textfeld | "positionen";
}

/** Was eingetragen wird, wenn eine Angabe noch nicht gemacht werden kann. */
export const NOCH_NICHT_BEKANNT = "noch nicht bekannt";

/** Angaben, die auf jeder Anforderung stehen sollen, mit dem Grundsatz dazu. */
const PFLICHT: readonly (readonly [Textfeld, string])[] = [
    ["nummer", "Anforderungsnummer fehlt. Klare Nummerierung; die Nummer geht in den Einsatzauftrag über, auch bei Splittung."],
    ["anName", "Empfänger der Anforderung fehlt."],
    ["durchName", "Anfordernde Stelle fehlt."],
    ["bedarfstraeger", "Bedarfsträger / Anforderer fehlt."],
    ["lage", "Lage fehlt. Die abgebende Stelle braucht sie, um den Auftrag zu verstehen."],
    ["auftrag", "Auftrag fehlt. Aufträge statt Verfügbarkeitsabfragen; der Auftrag wird unterwegs nicht abgeändert."],
    ["einsatzort", "Einsatzort / Einsatzraum fehlt."],
    ["einsatzbeginnDatum", "Einsatzbeginn am Einsatzort (Datum) fehlt."],
    ["einsatzbeginnUhrzeit", "Einsatzbeginn am Einsatzort (Uhrzeit) fehlt."],
    ["eintreffenAb", "„Eintreffen frühestens“ fehlt. Zum „Eintreffen bis“ gehört auch das „ab wann“."],
    ["eintreffenBis", "„Eintreffen spätestens“ fehlt."],
    ["einsatzdauer", "Voraussichtliche Einsatzdauer fehlt. Möglichst einheitlich, mit An- und Abmarsch."],
    ["verbleib", "Vorgabe zum Verbleib der Ausstattung fehlt."],
    ["logistik", "Hinweise zur Logistik fehlen (Unterbringung, Verpflegung). Ohne Besonderheiten: das eintragen."],
    ["einsatzstrukturName", "Unterstellung in der Einsatzstruktur fehlt (vorgesetzte Stelle)."],
    ["behoerdenstrukturName", "Unterstellung in der Behördenstruktur fehlt."],
    ["fuehrung", "Führung und Verbindung fehlt (Anfahrt, Kontaktdaten)."],
    ["meldungBei", "„Meldung bei“ fehlt. Wo bis wann melden!"],
    ["meldungBisDatum", "„Meldung bis“ (Datum) fehlt. Wo bis wann melden!"],
    ["meldungBisUhrzeit", "„Meldung bis“ (Uhrzeit) fehlt."],
    ["rueckmeldungBis", "Frist für die Rückmeldung fehlt. Rückmeldung aus der abgebenden Struktur einfordern."],
    ["rueckmeldungAn", "Empfänger der Rückmeldung fehlt."],
    ["verfasser", "Verfasser / Funktion fehlt."]
];

/** Felder, die „Offene Punkte füllen“ mit `NOCH_NICHT_BEKANNT` belegt. */
export const FUELLBAR: readonly Textfeld[] = PFLICHT.map(([feld]) => feld).filter(feld => !["nummer", "anName", "durchName", "auftrag", "verfasser"].includes(feld));

/** Datum „TT.MM.JJJJ“ und Uhrzeit „HH:MM“ als Zeitpunkt, sonst `undefined`. */
export function zeitpunkt(datum: string | undefined, uhrzeit: string | undefined): Date | undefined {
    const tag = /^\s*(\d{1,2})\.(\d{1,2})\.(\d{4})\s*$/.exec(datum ?? "");
    const zeit = /^\s*(\d{1,2})[:.](\d{2})(?:\s*Uhr)?\s*$/.exec(uhrzeit ?? "");
    if (!tag || !zeit) {
        return undefined;
    }
    const ergebnis = new Date(Number(tag[3]), Number(tag[2]) - 1, Number(tag[1]), Number(zeit[1]), Number(zeit[2]));
    return Number.isNaN(ergebnis.getTime()) || ergebnis.getDate() !== Number(tag[1]) ? undefined : ergebnis;
}

/** Ob eine Bezeichnung nach Abkürzung aussieht: kurz und ohne ausgeschriebenes Wort. */
export function wirktAbgekuerzt(bezeichnung: string): boolean {
    const text = bezeichnung.trim();
    return text !== "" && text.length <= 14 && !/\p{Ll}{5,}/u.test(text);
}

/** Dauer in Stunden und Minuten, z. B. „17 h 30 min“. */
function dauer(ms: number): string {
    const minuten = Math.round(ms / 60_000);
    return `${Math.floor(minuten / 60)} h ${minuten % 60} min`;
}

/**
 * Prüft die Anforderung gegen die Grundsätze. Leere Angaben zuerst, dann
 * Hinweise. Die Liste ist eine Hilfe; die PDF entsteht auch mit offenen Punkten.
 */
export function pruefe(daten: AnforderungDaten): Pruefpunkt[] {
    const punkte: Pruefpunkt[] = [];
    const leer = (feld: Textfeld) => (daten[feld] ?? "").trim() === "";
    const positionen = (daten.positionen ?? []).filter(positionMitInhalt);
    for (const [feld, text] of PFLICHT) {
        if (leer(feld)) {
            punkte.push({ art: "fehlt", text, feld });
        }
    }
    if (positionen.length === 0 && leer("faehigkeiten")) {
        punkte.push({ art: "fehlt", text: "Weder Einheiten noch Fähigkeiten genannt. Anforderung nach StAN oder nach Fähigkeiten.", feld: "positionen" });
    }
    if ((daten.art ?? "").trim() === "Verfügbarkeitsabfrage") {
        punkte.push({ art: "hinweis", text: "Verfügbarkeitsabfrage: Die Grundsätze sehen Aufträge statt Verfügbarkeitsabfragen vor.", feld: "art" });
    }
    for (const [index, position] of positionen.entries()) {
        if (wirktAbgekuerzt(position.einheit ?? "")) {
            punkte.push({ art: "hinweis", text: `Position ${index + 1}: „${(position.einheit ?? "").trim()}“ sieht nach einer Abkürzung aus. Keine Abkürzungen, Bezeichnung ausschreiben.`, feld: "positionen" });
        }
        if ((position.einheit ?? "").trim() !== "" && (position.aufgabe ?? "").trim() === "") {
            punkte.push({ art: "hinweis", text: `Position ${index + 1}: Einsatzoption und nötige Sonderausstattung fehlen.`, feld: "positionen" });
        }
    }
    for (const feld of ["einsatzbeginnDatum", "einsatzbeginnUhrzeit", "eintreffenAb", "eintreffenBis", "meldungBisDatum", "meldungBisUhrzeit"] as const) {
        if (/\bsofort\b/i.test(daten[feld] ?? "")) {
            punkte.push({ art: "hinweis", text: "„Sofort“ ist kein Zeitpunkt. Vorausschauend planen und Datum und Uhrzeit nennen.", feld });
            break;
        }
    }
    const erstellt = zeitpunkt(daten.datum, daten.uhrzeit);
    const beginn = zeitpunkt(daten.einsatzbeginnDatum, daten.einsatzbeginnUhrzeit);
    if (erstellt && beginn) {
        punkte.push(beginn.getTime() <= erstellt.getTime()
            ? { art: "hinweis", text: "Der Einsatzbeginn liegt nicht nach dem Zeitpunkt der Anforderung.", feld: "einsatzbeginnDatum" }
            : {
                art: "hinweis", feld: "einsatzbeginnDatum",
                text: `Vorlauf bis zum Einsatzbeginn: ${dauer(beginn.getTime() - erstellt.getTime())}. Bearbeitung, Alarmierung, Anmarsch und Ruhezeit nach dem Anmarsch müssen hineinpassen.`
            });
    }
    const meldung = zeitpunkt(daten.meldungBisDatum, daten.meldungBisUhrzeit);
    if (meldung && beginn && meldung.getTime() > beginn.getTime()) {
        punkte.push({ art: "hinweis", text: "„Meldung bis“ liegt nach dem Einsatzbeginn.", feld: "meldungBisDatum" });
    }
    if (!leer("einsatzdauer") && !/marsch|reise/i.test(daten.einsatzdauer ?? "") && (daten.einsatzdauer ?? "").trim() !== NOCH_NICHT_BEKANNT) {
        punkte.push({ art: "hinweis", text: "Einsatzdauer: dazuschreiben, ob An- und Abmarsch enthalten sind. Ruhezeiten nach dem Anmarsch und vor dem Abmarsch beachten.", feld: "einsatzdauer" });
    }
    return punkte;
}

/** Belegt die offenen Pflichtangaben mit „noch nicht bekannt“. */
export function fuelleOffene(daten: AnforderungDaten): AnforderungDaten {
    const neu: AnforderungDaten = { ...daten };
    for (const feld of FUELLBAR) {
        if ((neu[feld] ?? "").trim() === "") {
            neu[feld] = NOCH_NICHT_BEKANNT;
        }
    }
    return neu;
}

// ---- Folgeanforderung ---------------------------------------------------------

/** Zählt die letzte Zahl einer Nummer hoch: „BR-162“ wird „BR-163“. Ohne Zahl bleibt sie. */
export function naechsteNummer(nummer: string): string {
    const treffer = /^(.*?)(\d+)(\D*)$/s.exec(nummer);
    if (!treffer) {
        return nummer;
    }
    const zahl = String(BigInt(treffer[2] as string) + 1n).padStart((treffer[2] as string).length, "0");
    return `${treffer[1]}${zahl}${treffer[3]}`;
}

/** Was die nächste Anforderung nicht übernimmt: der Bedarf selbst und die Absendung. */
const NICHT_UEBERNEHMEN: readonly Textfeld[] = [
    "thema", "status", "datum", "uhrzeit", "auftrag", "faehigkeiten", "auflagen", "namentlich", "verbleib",
    "abgesandtAn", "abgesandtAm", "abgesandtDurch"
];

/**
 * Nächste Anforderung im selben Einsatz: Stellen, Lage, Ort, Zeiten,
 * Unterstellung, Logistik und Meldung bleiben; Thema, Auftrag, Bedarf,
 * Einheiten, Auflagen und Absendung werden leer, die Nummer zählt hoch.
 */
export function naechsteAnforderung(daten: AnforderungDaten): AnforderungDaten {
    const neu: AnforderungDaten = { ...bereinige(daten as Record<string, unknown>) };
    for (const feld of NICHT_UEBERNEHMEN) {
        delete neu[feld];
    }
    delete neu.positionen;
    if (neu.nummer) {
        neu.nummer = naechsteNummer(neu.nummer);
    }
    return neu;
}
