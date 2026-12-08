import { jsPDF } from "jspdf";
import { zeichneAnforderung, type AnforderungDaten, type AnforderungOptionen } from "../../src/index.js";
import { kodiere, PDF_KENNUNG } from "./austausch.js";

/** Herkunftszeile am Blattrand jeder Anforderung, die diese App erzeugt. */
export const HERKUNFT = "Erstellt mit einheitenanforderung";

/** Titel im Kopf: die Art des Vorgangs. */
export function titel(daten: AnforderungDaten): string {
    return (daten.art ?? "").trim() === "Verfügbarkeitsabfrage" ? "Verfügbarkeitsabfrage" : "Kräfteanforderung";
}

/**
 * Setzt die Anforderung in eine PDF. Die Feldwerte stehen zusätzlich kodiert
 * im Info-Eintrag „Keywords“ (`einheitenanforderung:v1:<base64url>`), damit die
 * App die PDF wieder einlesen kann.
 */
export async function erzeugePdf(daten: AnforderungDaten, optionen: AnforderungOptionen, { komprimiert = true } = {}): Promise<{ pdf: jsPDF; seiten: number }> {
    const kodiert = await kodiere(daten);
    const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "p", compress: komprimiert });
    pdf.setProperties({ title: titel(daten), creator: "einheitenanforderung", keywords: `${PDF_KENNUNG}${kodiert}` });
    const satz = zeichneAnforderung(pdf, daten, { fusszeile: HERKUNFT, titel: titel(daten), ...optionen });
    return { pdf, seiten: satz.seiten.length };
}

/** Dateiname aus Nummer und Zeitpunkt, z. B. „anforderung_BR-162_2026-12-08_143000.pdf“. */
export function dateiname(zeit: Date, nummer = ""): string {
    const zwei = (zahl: number) => String(zahl).padStart(2, "0");
    const nr = nummer.replace(/[^\p{L}\p{N}-]+/gu, "").slice(0, 24);
    return [
        "anforderung", nr,
        `${zeit.getFullYear()}-${zwei(zeit.getMonth() + 1)}-${zwei(zeit.getDate())}_${zwei(zeit.getHours())}${zwei(zeit.getMinutes())}${zwei(zeit.getSeconds())}`
    ].filter(Boolean).join("_") + ".pdf";
}
