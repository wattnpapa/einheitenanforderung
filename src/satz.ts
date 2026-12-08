import type { jsPDF } from "jspdf";
import {
    RESSOURCENARTEN, STELLEN_AN, STELLEN_DURCH, UNTERSTELLUNG_BEHOERDE, UNTERSTELLUNG_EINSATZ,
    type AnforderungDaten, type Position
} from "./daten.js";
import { fuerPdf, kuerzeAufBreite, umbrechen } from "./text.js";

// Satz der Kräfteanforderung: rechnet aus, was wohin kommt, und legt es als
// Liste einfacher Zeichenelemente je Seite ab. Gezeichnet wird erst danach
// (zeichnen.ts); eine Vorschau kann dieselbe Liste anders darstellen.
//
// Der Aufbau folgt dem Vordruck „Kräfteanforderung“ des THW: Blöcke mit grauer
// Kopfzeile, darin Ankreuzfelder, beschriftete Zeilen und freie Textfelder.
// Jeder Block besteht hier aus einzelnen Textzeilen; ein Seitenumbruch kann
// deshalb zwischen zwei beliebigen Zeilen liegen und schneidet nie Text ab.

/** Ein Zeichenelement. Maße in mm von der linken oberen Blattecke. */
export type Element =
    /** Gefüllte Fläche ohne Rand. */
    | { readonly art: "flaeche"; readonly x: number; readonly y: number; readonly b: number; readonly h: number; readonly farbe: string }
    /** Gerade Linie, Stärke in mm. */
    | { readonly art: "linie"; readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number; readonly staerke: number }
    /**
     * Text in Helvetica. `x`/`y` ist der Ankerpunkt auf der Grundlinie,
     * `groesse` in pt, `breite` die in der PDF gemessene Breite in mm.
     */
    | {
        readonly art: "text";
        readonly text: string;
        readonly x: number;
        readonly y: number;
        readonly groesse: number;
        readonly fett: boolean;
        readonly farbe: string;
        readonly ausrichtung: "links" | "mitte" | "rechts";
        readonly breite: number;
    }
    /** Bild, etwa ein Logo. */
    | {
        readonly art: "bild";
        readonly daten: string | Uint8Array;
        readonly format: "PNG" | "JPEG";
        readonly x: number;
        readonly y: number;
        readonly b: number;
        readonly h: number;
    }
    /**
     * Wasserzeichen: großer, blasser, fetter Text quer über die Seite, hinter
     * allem anderen. `x`/`y` ist der Anfang der Grundlinie, `winkel` die
     * Drehung gegen den Uhrzeigersinn in Grad, `breite` die ungedrehte Breite.
     */
    | {
        readonly art: "wasserzeichen";
        readonly text: string;
        readonly x: number;
        readonly y: number;
        readonly groesse: number;
        readonly farbe: string;
        readonly winkel: number;
        readonly breite: number;
    };

export interface Seite {
    readonly elemente: readonly Element[];
}

/** Logo rechts im Kopf. Breite und Höhe in Pixeln, nur fürs Seitenverhältnis. */
export interface AnforderungLogo {
    daten: string | Uint8Array;
    format: "PNG" | "JPEG";
    breite: number;
    hoehe: number;
}

export interface AnforderungOptionen {
    /** Titel im Kopf. Standard „Kräfteanforderung“. */
    titel?: string;
    /**
     * Text rechts im Kopf, Zeilen mit „\n“ getrennt. Standard
     * „Technisches\nHilfswerk“; leer lässt die Stelle frei (oder nur das Logo).
     */
    organisation?: string;
    logo?: AnforderungLogo | undefined;
    /**
     * Schriftgröße der Eintragungen in pt. Ohne Angabe sucht der Satz zwischen
     * 10 und 8 pt die größte, mit der die Anforderung auf möglichst wenige
     * Seiten passt.
     */
    schriftgroesse?: number | undefined;
    /** Kleiner Text links unten am Blattrand, z. B. eine Herkunftsangabe. */
    fusszeile?: string | undefined;
    /**
     * Am Ende einen leeren Block „Rückmeldung der entsendenden Stelle“ zum
     * Ausfüllen von Hand anfügen (Einheit, Stärke, Erreichbarkeit,
     * voraussichtliches Eintreffen).
     */
    rueckmeldung?: boolean | undefined;
}

export interface Anforderungssatz {
    readonly seiten: readonly Seite[];
    /** Schriftgröße der Eintragungen in pt. */
    readonly schriftgroesse: number;
}

// ---- Maße (mm) -------------------------------------------------------------

export const BLATT_BREITE = 210;
export const BLATT_HOEHE = 297;
/** Seitenränder links 25 mm und rechts 20 mm nach DIN 5008. */
const LINKS = 25;
const RECHTS = BLATT_BREITE - 20;
const BREITE = RECHTS - LINKS;
const OBEN = 10;
/** Unterkante des Formulars; darunter steht nur noch die Fußzeile. */
const UNTEN = 284;
const FUSS_Y = 291;

const KOPF_HOEHE = 11;
const BLOCK_KOPF = 5.4;
const STRICH = 0.2;
const STRICH_FEIN = 0.12;
const RAND = 1.5;
const KASTEN = 2.6;

const GRAU_FLAECHE = "#c8c8c8";
const GRAU_HELL = "#ececec";
const SCHWARZ = "#000000";
const GRAU = "#555555";
const BESCHRIFTUNG = "#333333";
/** Wasserzeichen einer Übung: helles Rot, blass genug, dass der Text darüber lesbar bleibt, kräftig genug für den Drucker. */
const WASSERZEICHEN = { text: "ÜBUNG", groesse: 120, winkel: 45, farbe: "#f4b8b8" } as const;

const PT = 25.4 / 72;
const SCHRIFT_TITEL = 15;
const SCHRIFT_BLOCK = 10;
const SCHRIFT_BESCHRIFTUNG = 8;

/** Abstände zwischen den Blöcken: wie im Vordruck, und eng, wenn das eine Seite spart. */
const BLOCKABSTAENDE = [3, 1.6] as const;
/** Schriftgrößen der Eintragungen, die die automatische Wahl probiert. */
export const SCHRIFTGROESSEN = [10, 9.5, 9, 8.5, 8] as const;

/** Zeilenabstand in mm für eine Schriftgröße in pt. */
function zeilenhoehe(groesse: number): number {
    return groesse * PT * 1.18;
}

/** Abstand von der Oberkante einer Textzeile bis zur Grundlinie. */
function oberlaenge(groesse: number): number {
    return groesse * PT * 0.86;
}

// ---- Satz ------------------------------------------------------------------

/**
 * Setzt die Anforderung. Ohne feste Schriftgröße wird die größte gewählt, mit
 * der sie auf die geringste mögliche Seitenzahl passt; dabei rücken die
 * Blöcke auch enger zusammen, wenn das eine Seite spart.
 */
export function setzeAnforderung(pdf: jsPDF, daten: AnforderungDaten, optionen: AnforderungOptionen = {}): Anforderungssatz {
    const vorher = { schrift: pdf.getFont(), groesse: pdf.getFontSize() };
    daten = druckbareDaten(daten);
    optionen = {
        ...optionen,
        ...(optionen.titel !== undefined ? { titel: fuerPdf(optionen.titel) } : {}),
        ...(optionen.organisation !== undefined ? { organisation: fuerPdf(optionen.organisation) } : {}),
        ...(optionen.fusszeile ? { fusszeile: fuerPdf(optionen.fusszeile) } : {})
    };
    try {
        const groessen = optionen.schriftgroesse ? [optionen.schriftgroesse] : SCHRIFTGROESSEN;
        const versuche: Anforderungssatz[] = [];
        for (const groesse of groessen) {
            for (const abstand of BLOCKABSTAENDE) {
                const seiten = new Setzer(pdf, daten, optionen, groesse, abstand).setze().map(elemente => ({ elemente }));
                versuche.push({ seiten, schriftgroesse: groesse });
                // Auf einer Seite ist die größte Schrift gefunden.
                if (seiten.length === 1) {
                    return versuche[versuche.length - 1] as Anforderungssatz;
                }
            }
        }
        const wenigste = Math.min(...versuche.map(versuch => versuch.seiten.length));
        return versuche.find(versuch => versuch.seiten.length === wenigste) as Anforderungssatz;
    } finally {
        pdf.setFont(vorher.schrift.fontName, vorher.schrift.fontStyle);
        pdf.setFontSize(vorher.groesse);
    }
}

/** Alle Texte der Daten durch `fuerPdf`, damit Messen und Zeichnen dieselben Zeichen sehen. */
function druckbareDaten(daten: AnforderungDaten): AnforderungDaten {
    const ergebnis: Record<string, unknown> = {};
    for (const [schluessel, wert] of Object.entries(daten)) {
        if (typeof wert === "string") {
            ergebnis[schluessel] = fuerPdf(wert);
        } else if (typeof wert === "boolean") {
            ergebnis[schluessel] = wert;
        } else if (Array.isArray(wert)) {
            ergebnis[schluessel] = (wert as Position[]).map(position => Object.fromEntries(Object.entries(position ?? {})
                .filter(([, text]) => typeof text === "string").map(([feld, text]) => [feld, fuerPdf(text as string)])));
        }
    }
    return ergebnis as AnforderungDaten;
}

/** Eine Zelle einer beschrifteten Zeile. */
interface Zelle {
    /** Beschriftung vor dem Wert, klein gesetzt. */
    beschriftung?: string;
    wert?: string | undefined;
    /** Anteil an der Zeilenbreite; alle Zellen einer Zeile zusammen ergeben 1. */
    anteil?: number;
    fett?: boolean;
}

/**
 * Kleinstes Stück eines Blocks: eine Textzeile hoch (oder eine Zeile
 * Ankreuzfelder). Zwischen zwei Stücken darf die Seite wechseln.
 */
interface Stueck {
    h: number;
    zeichne: (oben: number) => void;
}

class Setzer {
    private readonly seiten: Element[][] = [];
    private elemente: Element[] = [];
    private y = OBEN;
    private readonly zeile: number;
    private readonly polster = 1.1;

    constructor(
        private readonly pdf: jsPDF,
        private readonly daten: AnforderungDaten,
        private readonly optionen: AnforderungOptionen,
        private readonly schrift: number,
        private readonly abstand: number
    ) {
        this.zeile = zeilenhoehe(schrift);
    }

    setze(): Element[][] {
        const d = this.daten;
        this.neueSeite();
        this.block("", [
            ...this.felder([
                { beschriftung: "Anf.-Nr.:", wert: d.nummer, anteil: 0.3, fett: true },
                { beschriftung: "Priorität:", wert: d.prioritaet, anteil: 0.22 },
                { beschriftung: "Datum:", wert: d.datum, anteil: 0.26 },
                { beschriftung: "Uhrzeit:", wert: d.uhrzeit, anteil: 0.22 }
            ], false),
            ...this.felder([{ beschriftung: "Thema:", wert: d.thema, fett: true }]),
            ...this.felder([
                { beschriftung: "Art:", wert: d.art, anteil: 0.52 },
                { beschriftung: "Status:", wert: d.status, anteil: 0.48 }
            ])
        ]);
        this.block("Anforderung an", [
            this.ankreuzen(STELLEN_AN, d.anArt),
            ...this.felder([
                { beschriftung: "Name der Dienststelle:", wert: d.anName, anteil: 0.62 },
                { beschriftung: "Empfänger (Funktion):", wert: d.anEmpfaenger, anteil: 0.38 }
            ]),
            ...this.erreichbarkeit(d.anTelefon, d.anEmail)
        ]);
        this.block("Anforderung durch", [
            this.ankreuzen(STELLEN_DURCH, d.durchArt),
            ...this.felder([{ beschriftung: "Name der Dienststelle:", wert: d.durchName }]),
            ...this.felder([
                { beschriftung: "Bearbeiter:", wert: d.durchBearbeiter, anteil: 0.4 },
                { beschriftung: "Funktion:", wert: d.durchFunktion, anteil: 0.4 },
                { beschriftung: "Kürzel:", wert: d.durchKuerzel, anteil: 0.2 }
            ]),
            ...this.erreichbarkeit(d.durchTelefon, d.durchEmail)
        ]);
        this.block("Bedarfsträger / Anforderer", [
            ...this.felder([{ beschriftung: "Bedarfsträger:", wert: d.bedarfstraeger }], false),
            ...this.felder([{ beschriftung: "Sachbearbeiter:", wert: d.bedarfSachbearbeiter }]),
            ...this.erreichbarkeit(d.bedarfTelefon, d.bedarfEmail)
        ]);
        this.block("Lage", this.freitext(d.lage, 3));
        this.block("Auftrag / Einsatzoptionen", this.freitext(d.auftrag, 3));
        this.block("Bedarf / Fähigkeiten", this.freitext(d.faehigkeiten, 2));
        this.block("Erforderliche Einheiten (mögliche Ressource)", [
            this.ankreuzen(RESSOURCENARTEN, d.ressourcenart, "Ressource:"),
            ...this.positionen(d.positionen ?? [])
        ]);
        this.block("Einsatzort und Zeiten", [
            ...this.felder([{ beschriftung: "Einsatzort / Einsatzraum:", wert: d.einsatzort }], false),
            ...this.felder([
                { beschriftung: "Einsatzbeginn am Einsatzort, Datum:", wert: d.einsatzbeginnDatum, anteil: 0.6 },
                { beschriftung: "Uhrzeit:", wert: d.einsatzbeginnUhrzeit, anteil: 0.4 }
            ]),
            ...this.felder([
                { beschriftung: "Eintreffen frühestens:", wert: d.eintreffenAb, anteil: 0.5 },
                { beschriftung: "spätestens:", wert: d.eintreffenBis, anteil: 0.5 }
            ]),
            ...this.felder([{ beschriftung: "Voraussichtliche Einsatzdauer:", wert: d.einsatzdauer }])
        ]);
        this.block("Auflagen / Abhängigkeiten (fachlich / zeitlich)", [
            ...this.freitext(d.auflagen, 2),
            ...this.felder([{ beschriftung: "Namentliche Anforderung:", wert: d.namentlich }]),
            ...this.felder([{ beschriftung: "Verbleib der Ausstattung:", wert: d.verbleib }])
        ]);
        this.block("Logistik (nur Besonderheiten)", this.freitext(d.logistik, 2));
        this.block("Unterstellungsverhältnis Einsatzstruktur", [
            this.ankreuzen(UNTERSTELLUNG_EINSATZ, d.einsatzstrukturArt),
            ...this.felder([{ beschriftung: "Bezeichnung:", wert: d.einsatzstrukturName }]),
            ...this.erreichbarkeit(d.einsatzstrukturTelefon, d.einsatzstrukturEmail)
        ]);
        this.block("Unterstellungsverhältnis Behördenstruktur", [
            this.ankreuzen(UNTERSTELLUNG_BEHOERDE, d.behoerdenstrukturArt),
            ...this.felder([{ beschriftung: "Name der Dienststelle:", wert: d.behoerdenstrukturName }]),
            ...this.erreichbarkeit(d.behoerdenstrukturTelefon, d.behoerdenstrukturEmail)
        ]);
        this.block("Führung und Verbindung (Anfahrt, Kontaktdaten)", this.freitext(d.fuehrung, 2));
        this.block("Meldung am Einsatzort", [
            ...this.felder([
                { beschriftung: "Meldung bis, Datum:", wert: d.meldungBisDatum, anteil: 0.6 },
                { beschriftung: "Uhrzeit:", wert: d.meldungBisUhrzeit, anteil: 0.4 }
            ], false),
            ...this.felder([{ beschriftung: "Meldung bei:", wert: d.meldungBei }]),
            ...this.felder([{ beschriftung: "Ansprechpartner:", wert: d.meldungAnsprechpartner }]),
            ...this.felder([{ beschriftung: "Adresse:", wert: d.meldungAdresse }]),
            ...this.erreichbarkeit(d.meldungTelefon, d.meldungEmail)
        ]);
        this.block("Rückmeldung an die anfordernde Stelle", [
            ...this.felder([
                { beschriftung: "Rückmeldung bis:", wert: d.rueckmeldungBis, anteil: 0.4 },
                { beschriftung: "an:", wert: d.rueckmeldungAn, anteil: 0.6 }
            ], false)
        ]);
        this.block("", [
            ...this.felder([
                { beschriftung: "Verfasser / Funktion:", wert: d.verfasser, anteil: 0.6 },
                { beschriftung: "Unterschrift:", anteil: 0.4 }
            ], false, 8.5),
            ...this.felder([
                { beschriftung: "Abgesandt an:", wert: d.abgesandtAn, anteil: 0.6 },
                { beschriftung: "Datum / Uhrzeit:", wert: d.abgesandtAm, anteil: 0.4 }
            ], true, 7),
            ...this.felder([
                { beschriftung: "Durch:", wert: d.abgesandtDurch, anteil: 0.6 },
                { beschriftung: "Unterschrift:", anteil: 0.4 }
            ], true, 8.5)
        ]);
        if (this.optionen.rueckmeldung) {
            this.block("Rückmeldung der entsendenden Stelle (von dort auszufüllen)", [
                ...this.felder([
                    { beschriftung: "Einheit / Dienststelle:", anteil: 0.6 },
                    { beschriftung: "Stärke:", anteil: 0.4 }
                ], false, 7),
                ...this.felder([
                    { beschriftung: "Einheitsführer/in:", anteil: 0.6 },
                    { beschriftung: "Erreichbarkeit:", anteil: 0.4 }
                ], true, 7),
                ...this.felder([
                    { beschriftung: "Abmarsch (Datum, Uhrzeit):", anteil: 0.6 },
                    { beschriftung: "Voraussichtliches Eintreffen:", anteil: 0.4 }
                ], true, 7),
                ...this.felder([{ beschriftung: "Bemerkungen:" }], true, 11)
            ]);
        }
        this.fusszeilen();
        return this.seiten;
    }

    // ---- Grundbausteine ----

    private neueSeite(): void {
        this.elemente = [];
        this.seiten.push(this.elemente);
        this.y = OBEN;
        // Zuerst, damit alles Weitere darüber liegt.
        if (this.daten.uebung) {
            this.wasserzeichen();
        }
        this.kopf(this.seiten.length > 1);
        this.y += KOPF_HOEHE + this.abstand;
    }

    private text(text: string, x: number, y: number, groesse: number, {
        fett = false,
        farbe = SCHWARZ,
        ausrichtung = "links"
    }: { fett?: boolean; farbe?: string; ausrichtung?: "links" | "mitte" | "rechts" } = {}): void {
        if (!text) {
            return;
        }
        this.pdf.setFont("helvetica", fett ? "bold" : "normal");
        this.pdf.setFontSize(groesse);
        this.elemente.push({ art: "text", text, x, y, groesse, fett, farbe, ausrichtung, breite: this.pdf.getTextWidth(text) });
    }

    private breite(text: string, groesse: number, fett = false): number {
        this.pdf.setFont("helvetica", fett ? "bold" : "normal");
        this.pdf.setFontSize(groesse);
        return this.pdf.getTextWidth(text);
    }

    /** „ÜBUNG“ diagonal über die Mitte des Formulars, auf jeder Seite gleich. */
    private wasserzeichen(): void {
        const { text, groesse, winkel, farbe } = WASSERZEICHEN;
        const breite = this.breite(text, groesse, true);
        const hoehe = groesse * PT * 0.72;
        const bogen = winkel * Math.PI / 180;
        const x = (LINKS + RECHTS) / 2 - (breite / 2) * Math.cos(bogen) + (hoehe / 2) * Math.sin(bogen);
        const y = (OBEN + UNTEN) / 2 + (breite / 2) * Math.sin(bogen) + (hoehe / 2) * Math.cos(bogen);
        this.elemente.push({ art: "wasserzeichen", text, x, y, groesse, farbe, winkel, breite });
    }

    private linie(x1: number, y1: number, x2: number, y2: number, staerke = STRICH): void {
        this.elemente.push({ art: "linie", x1, y1, x2, y2, staerke });
    }

    private umbrich(text: string | undefined, breite: number, fett = false): string[] {
        this.pdf.setFont("helvetica", fett ? "bold" : "normal");
        this.pdf.setFontSize(this.schrift);
        return umbrechen(this.pdf, text ?? "", breite);
    }

    // ---- Kopf ----

    private kopf(folgeseite: boolean): void {
        const oben = this.y;
        const titel = `${this.optionen.titel ?? "Kräfteanforderung"}${folgeseite ? " (Fortsetzung)" : ""}`;
        const rechtsBreite = 46;
        const nummer = (this.daten.nummer ?? "").replace(/\s+/g, " ").trim();
        // Links die Nummer: auf jeder Seite, damit ein loses Blatt zuzuordnen bleibt.
        if (nummer) {
            this.text("Anf.-Nr.", LINKS, oben + 3.4, SCHRIFT_BESCHRIFTUNG, { farbe: BESCHRIFTUNG });
            this.pdf.setFont("helvetica", "bold");
            this.pdf.setFontSize(12);
            this.text(kuerzeAufBreite(this.pdf, nummer, rechtsBreite - 2), LINKS, oben + 8.6, 12, { fett: true });
        }
        const titelBreite = BREITE - 2 * rechtsBreite;
        this.pdf.setFont("helvetica", "bold");
        let groesse = SCHRIFT_TITEL;
        this.pdf.setFontSize(groesse);
        while (this.pdf.getTextWidth(titel) > titelBreite && groesse > 8) {
            groesse -= 0.25;
            this.pdf.setFontSize(groesse);
        }
        this.text(kuerzeAufBreite(this.pdf, titel, titelBreite), (LINKS + RECHTS) / 2, oben + 5.2, groesse, { fett: true, ausrichtung: "mitte" });
        this.text("Die Anf.-Nr. immer mitführen, auch im Einsatzauftrag und bei Splittung.", (LINKS + RECHTS) / 2, oben + 9.6, 7,
            { farbe: GRAU, ausrichtung: "mitte" });
        this.organisation(RECHTS - rechtsBreite, oben, rechtsBreite);
    }

    /** Rechts im Kopf: Organisation als Text, rechts daneben das Logo. */
    private organisation(links: number, oben: number, breite: number): void {
        const logo = this.optionen.logo;
        let textRechts = links + breite;
        if (logo && logo.breite > 0 && logo.hoehe > 0) {
            const h = KOPF_HOEHE - 1;
            const b = Math.min(breite, h * logo.breite / logo.hoehe);
            const hoehe = b * logo.hoehe / logo.breite;
            const x = links + breite - b;
            this.elemente.push({ art: "bild", daten: logo.daten, format: logo.format, x, y: oben + (KOPF_HOEHE - 1 - hoehe) / 2, b, h: hoehe });
            textRechts = x - 1.5;
        }
        const zeilen = (this.optionen.organisation ?? "Technisches\nHilfswerk").split(/\r?\n|\\n/).map(z => z.trim()).filter(Boolean).slice(0, 3);
        const verfuegbar = textRechts - links;
        if (zeilen.length === 0 || verfuegbar < 5) {
            return;
        }
        this.pdf.setFont("helvetica", "bold");
        let groesse = zeilen.length > 2 ? 8 : 10;
        this.pdf.setFontSize(groesse);
        while (Math.max(...zeilen.map(z => this.pdf.getTextWidth(z))) > verfuegbar && groesse > 6) {
            groesse -= 0.25;
            this.pdf.setFontSize(groesse);
        }
        const abstand = groesse * PT * 1.1;
        const erste = oben + (KOPF_HOEHE - 1) / 2 - (zeilen.length - 1) * abstand / 2 + groesse * PT * 0.35;
        zeilen.forEach((zeile, index) => {
            this.pdf.setFont("helvetica", "bold");
            this.pdf.setFontSize(groesse);
            this.text(kuerzeAufBreite(this.pdf, zeile, verfuegbar), textRechts, erste + index * abstand, groesse, { fett: true, ausrichtung: "rechts" });
        });
    }

    // ---- Stücke eines Blocks ----

    /**
     * Eine Zeile mit einer oder mehreren beschrifteten Zellen. Der Wert bricht
     * in seiner Zelle um; die Zeile ist so hoch wie die längste Zelle, mindestens
     * `mindesthoehe`. Liefert je Textzeile ein Stück.
     */
    private felder(zellen: readonly Zelle[], trennlinie = true, mindesthoehe = 0): Stueck[] {
        let x = LINKS;
        const spalten = zellen.map(zelle => {
            const b = BREITE * (zelle.anteil ?? 1 / zellen.length);
            const beschriftung = zelle.beschriftung ?? "";
            const wertX = x + RAND + (beschriftung ? this.breite(beschriftung, SCHRIFT_BESCHRIFTUNG) + 1.4 : 0);
            const spalte = {
                x, b, beschriftung, wertX, fett: Boolean(zelle.fett),
                zeilen: this.umbrich(zelle.wert, Math.max(8, x + b - RAND - wertX), Boolean(zelle.fett))
            };
            x += b;
            return spalte;
        });
        const anzahl = Math.max(1, ...spalten.map(spalte => spalte.zeilen.length));
        const zusatz = Math.max(0, mindesthoehe - anzahl * this.zeile - 2 * this.polster);
        return Array.from({ length: anzahl }, (_, index): Stueck => {
            const erste = index === 0;
            const letzte = index === anzahl - 1;
            const h = this.zeile + (erste ? this.polster : 0) + (letzte ? this.polster + zusatz : 0);
            return {
                h,
                zeichne: oben => {
                    if (erste && trennlinie) {
                        this.linie(LINKS, oben, RECHTS, oben, STRICH_FEIN);
                    }
                    const grundlinie = oben + (erste ? this.polster : 0) + oberlaenge(this.schrift);
                    spalten.forEach((spalte, nummer) => {
                        if (nummer > 0) {
                            this.linie(spalte.x, oben, spalte.x, oben + h, STRICH_FEIN);
                        }
                        if (erste) {
                            this.text(spalte.beschriftung, spalte.x + RAND, grundlinie, SCHRIFT_BESCHRIFTUNG, { farbe: BESCHRIFTUNG });
                        }
                        this.text(spalte.zeilen[index] ?? "", spalte.wertX, grundlinie, this.schrift, { fett: spalte.fett });
                    });
                }
            };
        });
    }

    private erreichbarkeit(telefon: string | undefined, email: string | undefined): Stueck[] {
        return this.felder([
            { beschriftung: "Tel.-Nr.:", wert: telefon, anteil: 0.4 },
            { beschriftung: "E-Mail:", wert: email, anteil: 0.6 }
        ]);
    }

    /** Freier Text über die ganze Breite, mindestens `mindestzeilen` hoch. */
    private freitext(text: string | undefined, mindestzeilen: number): Stueck[] {
        const zeilen = this.umbrich(text, BREITE - 2 * RAND);
        while (zeilen.length < mindestzeilen) {
            zeilen.push("");
        }
        return zeilen.map((zeile, index): Stueck => {
            const erste = index === 0;
            const letzte = index === zeilen.length - 1;
            return {
                h: this.zeile + (erste ? this.polster : 0) + (letzte ? this.polster : 0),
                zeichne: oben => this.text(zeile, LINKS + RAND, oben + (erste ? this.polster : 0) + oberlaenge(this.schrift), this.schrift)
            };
        });
    }

    /** Eine Zeile Ankreuzfelder; angekreuzt ist die Wahl, die `wert` nennt. */
    private ankreuzen(wahl: readonly string[], wert: string | undefined, beschriftung = ""): Stueck {
        const gewaehlt = (wert ?? "").trim().toLowerCase();
        const h = Math.max(this.zeile, KASTEN) + 2 * this.polster;
        return {
            h,
            zeichne: oben => {
                const grundlinie = oben + this.polster + oberlaenge(this.schrift);
                let x = LINKS + RAND;
                if (beschriftung) {
                    this.text(beschriftung, x, grundlinie, SCHRIFT_BESCHRIFTUNG, { farbe: BESCHRIFTUNG });
                    x += this.breite(beschriftung, SCHRIFT_BESCHRIFTUNG) + 3;
                }
                const texte = wahl.map(eintrag => this.breite(eintrag, this.schrift));
                const bedarf = texte.reduce((summe, b) => summe + b + KASTEN + 1.4, 0);
                const luecke = Math.max(3, Math.min(14, (RECHTS - RAND - x - bedarf) / Math.max(1, wahl.length - 1)));
                wahl.forEach((eintrag, index) => {
                    const y = grundlinie - KASTEN + 0.2;
                    this.kasten(x, y, eintrag.toLowerCase() === gewaehlt);
                    this.text(eintrag, x + KASTEN + 1.4, grundlinie, this.schrift);
                    x += KASTEN + 1.4 + (texte[index] ?? 0) + luecke;
                });
            }
        };
    }

    private kasten(x: number, y: number, angekreuzt: boolean): void {
        this.linie(x, y, x + KASTEN, y);
        this.linie(x, y + KASTEN, x + KASTEN, y + KASTEN);
        this.linie(x, y, x, y + KASTEN);
        this.linie(x + KASTEN, y, x + KASTEN, y + KASTEN);
        if (angekreuzt) {
            this.linie(x + 0.4, y + 0.4, x + KASTEN - 0.4, y + KASTEN - 0.4, 0.35);
            this.linie(x + 0.4, y + KASTEN - 0.4, x + KASTEN - 0.4, y + 0.4, 0.35);
        }
    }

    /** Tabelle der angeforderten Einheiten; mindestens zwei Zeilen wie ein leerer Vordruck. */
    private positionen(positionen: readonly Position[]): Stueck[] {
        const spalten = [
            { titel: "Anzahl", b: 16 },
            { titel: "Einheit / Teileinheit", b: 62 },
            { titel: "Einsatzoption, konkrete Aufgabe, Sonderausstattung", b: BREITE - 78 }
        ];
        const xe = spalten.reduce<number[]>((liste, spalte) => [...liste, (liste[liste.length - 1] ?? LINKS) + spalte.b], [LINKS]);
        const senkrecht = (oben: number, h: number) => {
            for (const x of xe.slice(1, -1)) {
                this.linie(x, oben, x, oben + h, STRICH_FEIN);
            }
        };
        const kopfHoehe = SCHRIFT_BESCHRIFTUNG * PT * 1.18 + 1.4;
        const stuecke: Stueck[] = [{
            h: kopfHoehe,
            zeichne: oben => {
                this.elemente.push({ art: "flaeche", x: LINKS, y: oben, b: BREITE, h: kopfHoehe, farbe: GRAU_HELL });
                this.linie(LINKS, oben, RECHTS, oben, STRICH_FEIN);
                senkrecht(oben, kopfHoehe);
                spalten.forEach((spalte, index) =>
                    this.text(spalte.titel, (xe[index] ?? LINKS) + RAND, oben + 0.7 + oberlaenge(SCHRIFT_BESCHRIFTUNG), SCHRIFT_BESCHRIFTUNG, { farbe: BESCHRIFTUNG }));
            }
        }];
        const eintraege = positionen.filter(position => [position.anzahl, position.einheit, position.aufgabe].some(wert => (wert ?? "").trim() !== ""));
        const liste: Position[] = [...eintraege];
        while (liste.length < 2) {
            liste.push({});
        }
        for (const position of liste) {
            const zeilen = [position.anzahl, position.einheit, position.aufgabe]
                .map((wert, index) => this.umbrich(wert, (spalten[index]?.b ?? 10) - 2 * RAND));
            const anzahl = Math.max(1, ...zeilen.map(spalte => spalte.length));
            for (let index = 0; index < anzahl; index++) {
                const erste = index === 0;
                const letzte = index === anzahl - 1;
                const h = this.zeile + (erste ? this.polster : 0) + (letzte ? this.polster : 0);
                stuecke.push({
                    h,
                    zeichne: oben => {
                        if (erste) {
                            this.linie(LINKS, oben, RECHTS, oben, STRICH_FEIN);
                        }
                        senkrecht(oben, h);
                        const grundlinie = oben + (erste ? this.polster : 0) + oberlaenge(this.schrift);
                        zeilen.forEach((spalte, nummer) => this.text(spalte[index] ?? "", (xe[nummer] ?? LINKS) + RAND, grundlinie, this.schrift));
                    }
                });
            }
        }
        return stuecke;
    }

    // ---- Block ----

    /**
     * Setzt einen Block mit grauer Kopfzeile (ohne Titel: nur der Rahmen). Reicht
     * die Seite nicht, geht er auf der nächsten weiter, dort mit „(Fortsetzung)“.
     * Die Kopfzeile steht nie allein am Seitenende.
     */
    private block(titel: string, stuecke: readonly Stueck[]): void {
        const kopf = titel ? BLOCK_KOPF : 0;
        let index = 0;
        let fortsetzung = false;
        while (index < stuecke.length) {
            const frisch = this.y <= OBEN + KOPF_HOEHE + this.abstand + 0.01;
            // Mit der Kopfzeile müssen die ersten zwei Stücke passen (oder das einzige).
            const mindestens = stuecke.slice(index, index + 2).reduce((summe, stueck) => summe + stueck.h, 0);
            if (!frisch && this.y + kopf + mindestens > UNTEN) {
                this.neueSeite();
            }
            const oben = this.y;
            if (titel) {
                this.elemente.push({ art: "flaeche", x: LINKS, y: oben, b: BREITE, h: BLOCK_KOPF, farbe: GRAU_FLAECHE });
                this.text(`${titel}${fortsetzung ? " (Fortsetzung)" : ""}:`, LINKS + RAND, oben + 3.9, SCHRIFT_BLOCK, { fett: true });
                this.linie(LINKS, oben + BLOCK_KOPF, RECHTS, oben + BLOCK_KOPF);
            }
            let y = oben + kopf;
            let gesetzt = 0;
            while (index < stuecke.length) {
                const stueck = stuecke[index] as Stueck;
                // Das erste Stück einer frischen Seite kommt immer, sonst liefe die Schleife ewig.
                if (y + stueck.h > UNTEN && gesetzt > 0) {
                    break;
                }
                stueck.zeichne(y);
                y += stueck.h;
                gesetzt++;
                index++;
            }
            for (const kante of [oben, y]) {
                this.linie(LINKS, kante, RECHTS, kante);
            }
            this.linie(LINKS, oben, LINKS, y);
            this.linie(RECHTS, oben, RECHTS, y);
            this.y = y + this.abstand;
            if (index < stuecke.length) {
                this.neueSeite();
                fortsetzung = true;
            }
        }
    }

    // ---- Blattrand ----

    private fusszeilen(): void {
        const anzahl = this.seiten.length;
        const nummer = (this.daten.nummer ?? "").replace(/\s+/g, " ").trim();
        this.seiten.forEach((seite, index) => {
            this.elemente = seite;
            const rechts = [this.daten.uebung ? "ÜBUNG" : "", nummer ? `Anf.-Nr. ${nummer}` : "", `Seite ${index + 1} von ${anzahl}`].filter(Boolean).join(" · ");
            this.pdf.setFont("helvetica", "normal");
            this.pdf.setFontSize(7);
            const rechtsText = kuerzeAufBreite(this.pdf, rechts, BREITE / 2);
            this.text(rechtsText, RECHTS, FUSS_Y, 7, { farbe: GRAU, ausrichtung: "rechts" });
            const fuss = (this.optionen.fusszeile ?? "").replace(/\s+/g, " ").trim();
            if (fuss) {
                this.pdf.setFont("helvetica", "normal");
                this.pdf.setFontSize(7);
                this.text(kuerzeAufBreite(this.pdf, fuss, BREITE - this.pdf.getTextWidth(rechtsText) - 5), LINKS, FUSS_Y, 7, { farbe: GRAU });
            }
        });
    }
}
