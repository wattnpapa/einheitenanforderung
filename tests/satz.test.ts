import { jsPDF } from "jspdf";
import { describe, expect, it } from "vitest";
import { setzeAnforderung, zeichneAnforderung, type AnforderungDaten, type Element, type Seite } from "../src/index.js";

function neuePdf(): jsPDF {
    return new jsPDF({ unit: "mm", format: "a4", compress: false });
}

function texte(seite: Seite | undefined): string[] {
    return (seite?.elemente ?? []).filter((e): e is Extract<Element, { art: "text" }> => e.art === "text").map(e => e.text);
}

const alleTexte = (seiten: readonly Seite[]) => seiten.flatMap(seite => texte(seite));

const voll: AnforderungDaten = {
    nummer: "BR-162", art: "Anforderung", thema: "Pumparbeiten", prioritaet: "Normal", status: "Neu", datum: "08.12.2026", uhrzeit: "14:30",
    anArt: "RSt", anName: "Regionalstelle Oldenburg", anEmpfaenger: "Sachgebiet 3", anTelefon: "0441 1", anEmail: "a@example.org",
    durchArt: "sonstige", durchName: "Führungsstelle", durchBearbeiter: "Muster", durchFunktion: "Sachgebiet 1", durchKuerzel: "MM",
    bedarfstraeger: "Landkreis", lage: "Starkregen.", auftrag: "Pumpen über den Deich.", faehigkeiten: "Pumparbeiten",
    ressourcenart: "Personal und Material",
    positionen: [
        { anzahl: "2", einheit: "Fachgruppe Wasserschaden/Pumpen", aufgabe: "Pumpstrecke, zusätzlich 400 m Schlauch" },
        { anzahl: "", einheit: "", aufgabe: "" },
        { anzahl: "1", einheit: "Wasserrettungsgruppe" }
    ],
    einsatzort: "Schöpfwerk", einsatzbeginnDatum: "09.12.2026", einsatzbeginnUhrzeit: "08:00", eintreffenAb: "06:00", eintreffenBis: "07:30",
    einsatzdauer: "6 Tage", auflagen: "keine", namentlich: "keine", verbleib: "bleibt", logistik: "Sporthalle",
    einsatzstrukturArt: "THW-FüSt", einsatzstrukturName: "Führungsstelle", behoerdenstrukturArt: "RSt", behoerdenstrukturName: "Oldenburg",
    fuehrung: "B 212", meldungBisDatum: "09.12.2026", meldungBisUhrzeit: "07:30", meldungBei: "Meldekopf",
    rueckmeldungBis: "18:00", rueckmeldungAn: "S1", verfasser: "Muster", abgesandtAn: "RSt", abgesandtAm: "heute", abgesandtDurch: "Fm"
};

describe("setzeAnforderung", () => {
    it("setzt den leeren Vordruck in 10 pt mit allen Blöcken", () => {
        const satz = setzeAnforderung(neuePdf(), {});
        expect(satz.schriftgroesse).toBe(10);
        expect(alleTexte(satz.seiten)).toEqual(expect.arrayContaining([
            "Kräfteanforderung", "Technisches", "Hilfswerk", "Anforderung an:", "Anforderung durch:", "Bedarfsträger / Anforderer:",
            "Lage:", "Auftrag / Einsatzoptionen:", "Bedarf / Fähigkeiten:", "Erforderliche Einheiten (mögliche Ressource):",
            "Einsatzort und Zeiten:", "Logistik (nur Besonderheiten):", "Unterstellungsverhältnis Einsatzstruktur:",
            "Unterstellungsverhältnis Behördenstruktur:", "Führung und Verbindung (Anfahrt, Kontaktdaten):", "Meldung am Einsatzort:"
        ]));
        expect(alleTexte(satz.seiten)).not.toContain("Anf.-Nr.");
    });

    it("trägt alle Werte ein und kreuzt die gewählte Stelle an", () => {
        const satz = setzeAnforderung(neuePdf(), voll, { rueckmeldung: true, fusszeile: "Herkunft" });
        const alle = alleTexte(satz.seiten);
        for (const wert of ["BR-162", "Pumparbeiten", "Regionalstelle Oldenburg", "Fachgruppe Wasserschaden/Pumpen", "Wasserrettungsgruppe", "Meldekopf", "Herkunft"]) {
            expect(alle).toContain(wert);
        }
        expect(alle).toContain("Rückmeldung der entsendenden Stelle (von dort auszufüllen):");
        expect(alle.some(text => text.includes(`Seite 1 von ${satz.seiten.length}`) && text.includes("Anf.-Nr. BR-162"))).toBe(true);
        // Ein Kreuz sind zwei dicke Linien; vier Wahlen sind angekreuzt.
        const kreuze = satz.seiten.flatMap(seite => seite.elemente).filter(e => e.art === "linie" && e.staerke === 0.35);
        expect(kreuze).toHaveLength(5 * 2);
        // Leere Positionen fallen weg, der Kopf steht auf jeder Seite.
        for (const seite of satz.seiten) {
            expect(texte(seite)).toContain("BR-162");
        }
    });

    it("schneidet langen Text nicht ab und setzt Blöcke fort", () => {
        const lage = Array.from({ length: 150 }, (_, i) => `Zeile ${i + 1} der Lage.`).join("\n");
        const satz = setzeAnforderung(neuePdf(), { ...voll, lage });
        expect(satz.seiten.length).toBeGreaterThan(2);
        const alle = alleTexte(satz.seiten);
        expect(alle).toContain("Zeile 1 der Lage.");
        expect(alle).toContain("Zeile 150 der Lage.");
        expect(alle).toContain("Lage (Fortsetzung):");
        expect(alle).toContain("Kräfteanforderung (Fortsetzung)");
        for (const element of satz.seiten.flatMap(seite => seite.elemente)) {
            if (element.art === "text") {
                expect(element.y).toBeLessThan(292);
            }
        }
    });

    it("wählt kleinere Schrift, wenn das eine Seite spart, und achtet eine feste Größe", () => {
        const pdf = neuePdf();
        const seitenBei = (zeilen: number, schriftgroesse?: number) =>
            setzeAnforderung(pdf, { lage: Array.from({ length: zeilen }, (_, i) => `L${i}`).join("\n") }, { schriftgroesse });
        let gefunden = false;
        for (let zeilen = 1; zeilen < 80 && !gefunden; zeilen++) {
            const fest = seitenBei(zeilen, 10);
            const auto = seitenBei(zeilen);
            expect(fest.schriftgroesse).toBe(10);
            expect(auto.seiten.length).toBeLessThanOrEqual(fest.seiten.length);
            if (auto.schriftgroesse < 10) {
                gefunden = true;
                expect(auto.seiten.length).toBeLessThan(setzeAnforderung(pdf, { lage: Array.from({ length: zeilen }, (_, i) => `L${i}`).join("\n") }, { schriftgroesse: 10.0001 }).seiten.length + 1);
            }
        }
        expect(gefunden).toBe(true);
    });

    it("zeigt Übung, Titel, Organisation und Logo", () => {
        const logo = { daten: "data:image/png;base64,AAAA", format: "PNG" as const, breite: 200, hoehe: 100 };
        const satz = setzeAnforderung(neuePdf(), { nummer: "7", uebung: true }, { titel: "Verfügbarkeitsabfrage", organisation: "Feuerwehr\\nMusterstadt\nZug 1", logo });
        const erste = satz.seiten[0]?.elemente ?? [];
        expect(erste[0]?.art).toBe("wasserzeichen");
        expect(erste.some(e => e.art === "bild")).toBe(true);
        expect(texte(satz.seiten[0])).toEqual(expect.arrayContaining(["Verfügbarkeitsabfrage", "Feuerwehr", "Musterstadt", "Zug 1"]));
        expect(alleTexte(satz.seiten).some(text => text.startsWith("ÜBUNG · Anf.-Nr. 7"))).toBe(true);
        const ohne = setzeAnforderung(neuePdf(), {}, { organisation: "", logo: { ...logo, breite: 0 } });
        expect(texte(ohne.seiten[0])).not.toContain("Technisches");
        expect(ohne.seiten[0]?.elemente.some(e => e.art === "bild")).toBe(false);
    });

    it("lässt Schrift und Größe der PDF, wie sie waren", () => {
        const pdf = neuePdf();
        pdf.setFont("times", "italic");
        pdf.setFontSize(17);
        setzeAnforderung(pdf, voll);
        expect(pdf.getFont().fontName).toBe("times");
        expect(pdf.getFontSize()).toBe(17);
    });
});

describe("zeichneAnforderung", () => {
    it("zeichnet alle Seiten in die PDF", () => {
        const pdf = neuePdf();
        const satz = zeichneAnforderung(pdf, { ...voll, uebung: true }, { rueckmeldung: true });
        expect(pdf.getNumberOfPages()).toBe(satz.seiten.length);
        const roh = pdf.output();
        expect(roh).toContain("BR-162");
        expect(roh).toContain("Regionalstelle Oldenburg");
    });
});
