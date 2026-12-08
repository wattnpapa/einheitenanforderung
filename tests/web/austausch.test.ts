import { describe, expect, it } from "vitest";
import {
    BESCHAEDIGT, datenAusFragment, dekodiere, findePdfDaten, istPdf, KEINE_PDF_DATEN, kodiere, leseAusPdf, linkMitDaten, tausender
} from "../../web/src/austausch.js";
import { dateiname, erzeugePdf, titel } from "../../web/src/pdf.js";

const daten = { nummer: "BR-162", lage: "Zeile 1\nZeile 2 äöü", uebung: true, positionen: [{ anzahl: "2", einheit: "Bergungsgruppe" }] };

describe("Austausch", () => {
    it("kodiert und dekodiert", async () => {
        const kodiert = await kodiere({ ...daten, thema: " " });
        expect(kodiert).toMatch(/^[A-Za-z0-9_-]+$/);
        expect(await dekodiere(kodiert)).toEqual(daten);
        expect(datenAusFragment(new URL(linkMitDaten("https://example.org/", kodiert)).hash)).toBe(kodiert);
        expect(datenAusFragment("#x=1")).toBeUndefined();
        expect(tausender(12345)).toBe("12\u00a0345");
    });

    it("lehnt kaputte Daten ab", async () => {
        await expect(dekodiere("!!!")).rejects.toThrow(BESCHAEDIGT);
        await expect(dekodiere("AAAA")).rejects.toThrow(BESCHAEDIGT);
    });

    it("liest die Anforderung aus der eigenen PDF", async () => {
        const { pdf, seiten } = await erzeugePdf(daten, {});
        expect(seiten).toBeGreaterThan(0);
        const bytes = pdf.output("arraybuffer");
        expect(istPdf("x.bin", "", bytes)).toBe(true);
        expect(istPdf("x.txt", "", new TextEncoder().encode("hallo"))).toBe(false);
        expect(findePdfDaten(bytes)).toBeTruthy();
        expect(await leseAusPdf(bytes)).toEqual(daten);
        await expect(leseAusPdf(new TextEncoder().encode("%PDF-1.4"))).rejects.toThrow(KEINE_PDF_DATEN);
    });

    it("benennt Titel und Datei", () => {
        expect(titel({ art: "Verfügbarkeitsabfrage" })).toBe("Verfügbarkeitsabfrage");
        expect(titel({})).toBe("Kräfteanforderung");
        expect(dateiname(new Date(2026, 11, 8, 14, 30, 5), "BR 162/a")).toBe("anforderung_BR162a_2026-12-08_143005.pdf");
        expect(dateiname(new Date(2026, 0, 1, 0, 0, 0))).toBe("anforderung_2026-01-01_000000.pdf");
    });
});
