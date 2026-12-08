import { describe, expect, it } from "vitest";
import {
    bereinige, fuelleOffene, hatInhalt, naechsteAnforderung, naechsteNummer, NOCH_NICHT_BEKANNT, pruefe, wirktAbgekuerzt, zeitpunkt
} from "../../web/src/felder.js";

describe("bereinige", () => {
    it("behält nur bekannte Felder mit Inhalt", () => {
        expect(bereinige({ nummer: "1", thema: "  ", fremd: "x", lage: 5, uebung: true, positionen: [{ einheit: "Bergungsgruppe", boese: "x" }, {}, null, "x"] }))
            .toEqual({ nummer: "1", uebung: true, positionen: [{ einheit: "Bergungsgruppe" }] });
        expect(bereinige({ uebung: "ja", positionen: "x" })).toEqual({});
        expect(hatInhalt({})).toBe(false);
        expect(hatInhalt({ positionen: [{ anzahl: "1" }] })).toBe(true);
    });
});

describe("pruefe", () => {
    it("meldet fehlende Angaben und Hinweise", () => {
        const punkte = pruefe({ art: "Verfügbarkeitsabfrage", positionen: [{ einheit: "FGr N" }], eintreffenAb: "ab sofort", einsatzdauer: "6 Tage" });
        const texte = punkte.map(punkt => punkt.text).join("\n");
        expect(punkte.filter(punkt => punkt.art === "fehlt").map(punkt => punkt.feld)).toEqual(expect.arrayContaining(["nummer", "auftrag", "meldungBei", "rueckmeldungBis"]));
        expect(texte).toContain("Aufträge statt Verfügbarkeitsabfragen");
        expect(texte).toContain("sieht nach einer Abkürzung aus");
        expect(texte).toContain("Sonderausstattung fehlen");
        expect(texte).toContain("„Sofort“ ist kein Zeitpunkt");
        expect(texte).toContain("An- und Abmarsch enthalten");
        expect(texte).not.toContain("Weder Einheiten noch Fähigkeiten");
        expect(pruefe({}).some(punkt => punkt.feld === "positionen" && punkt.art === "fehlt")).toBe(true);
    });

    it("rechnet den Vorlauf und erkennt verdrehte Zeiten", () => {
        const basis = { datum: "08.12.2026", uhrzeit: "14:30", einsatzbeginnDatum: "09.12.2026", einsatzbeginnUhrzeit: "08:00" };
        expect(pruefe(basis).map(punkt => punkt.text).join("\n")).toContain("17 h 30 min");
        expect(pruefe({ ...basis, einsatzbeginnDatum: "08.12.2026" }).map(punkt => punkt.text).join("\n")).toContain("liegt nicht nach dem Zeitpunkt der Anforderung");
        expect(pruefe({ ...basis, meldungBisDatum: "09.12.2026", meldungBisUhrzeit: "09:00" }).map(punkt => punkt.text).join("\n")).toContain("„Meldung bis“ liegt nach dem Einsatzbeginn");
    });

    it("ist nach dem Füllen ohne fehlende füllbare Angaben", () => {
        const gefuellt = fuelleOffene({ nummer: "1", anName: "a", durchName: "b", auftrag: "c", verfasser: "d", faehigkeiten: "e", lage: "bleibt" });
        expect(gefuellt.lage).toBe("bleibt");
        expect(gefuellt.logistik).toBe(NOCH_NICHT_BEKANNT);
        expect(pruefe(gefuellt)).toEqual([]);
    });
});

describe("Hilfen", () => {
    it("liest Zeitpunkte", () => {
        expect(zeitpunkt("09.12.2026", "8:05 Uhr")?.getHours()).toBe(8);
        expect(zeitpunkt("31.02.2026", "08:00")).toBeUndefined();
        expect(zeitpunkt("morgen", "08:00")).toBeUndefined();
        expect(zeitpunkt("09.12.2026", undefined)).toBeUndefined();
    });

    it("erkennt Abkürzungen", () => {
        expect(wirktAbgekuerzt("FGr WP (A)")).toBe(true);
        expect(wirktAbgekuerzt("Bergungsgruppe")).toBe(false);
        expect(wirktAbgekuerzt("")).toBe(false);
    });

    it("zählt Nummern hoch", () => {
        expect(naechsteNummer("BR-162")).toBe("BR-163");
        expect(naechsteNummer("009/a")).toBe("010/a");
        expect(naechsteNummer("ohne")).toBe("ohne");
    });

    it("baut die nächste Anforderung", () => {
        const folge = naechsteAnforderung({ nummer: "BR-9", thema: "x", auftrag: "y", lage: "bleibt", positionen: [{ einheit: "z" }], uebung: true, abgesandtAn: "w" });
        expect(folge).toEqual({ nummer: "BR-10", lage: "bleibt", uebung: true });
        expect(naechsteAnforderung({ lage: "a" })).toEqual({ lage: "a" });
    });
});
