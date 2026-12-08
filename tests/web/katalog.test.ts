import { describe, expect, it } from "vitest";
import { FAEHIGKEITEN, HERKUENFTE, HERKUNFT_NDS, HERKUNFT_THW, KATALOG, staerkeText, sucheEinheiten, sucheFaehigkeiten } from "../../web/src/katalog.js";

describe("Katalog", () => {
    it("führt THW, Niedersachsen und weitere Organisationen", () => {
        expect(HERKUENFTE.slice(0, 2)).toEqual([HERKUNFT_THW, HERKUNFT_NDS]);
        expect(HERKUENFTE).toEqual(expect.arrayContaining(["Feuerwehr Niedersachsen", "Katastrophenschutz Niedersachsen", "DLRG"]));
        expect(KATALOG.length).toBeGreaterThan(350);
        expect(new Set(KATALOG.map(einheit => einheit.bezeichnung)).size).toBe(KATALOG.length);
    });

    it("findet Einheiten über Name, Fahrzeug und Umlaute", () => {
        const bergung = sucheEinheiten("bergungsgruppe", HERKUNFT_THW);
        expect(bergung[0]).toMatchObject({ name: "Bergungsgruppe", bezeichnung: "Bergungsgruppe (THW, StAN 02-02)" });
        expect(staerkeText(bergung[0]?.staerke)).toBe("0/2/7/9");
        expect(staerkeText(undefined)).toBe("");
        expect(sucheEinheiten("raeumen").some(einheit => einheit.name.startsWith("Fachgruppe Räumen"))).toBe(true);
        expect(sucheEinheiten("GW Tauchen", HERKUNFT_NDS).map(einheit => einheit.name)).toContain("Einsatztauchgruppe");
        expect(sucheEinheiten("gibtesnicht")).toEqual([]);
    });

    it("findet Fähigkeiten mit den Einheiten nach Stufe", () => {
        expect(sucheFaehigkeiten(" ")).toEqual([]);
        const thw = sucheFaehigkeiten("deich").find(faehigkeit => faehigkeit.herkunft === HERKUNFT_THW);
        expect(thw?.einheiten.length).toBeGreaterThan(0);
        const stufen = thw?.einheiten.map(eintrag => eintrag.stufe ?? 0) ?? [];
        expect([...stufen].sort()).toEqual(stufen);
        const nds = sucheFaehigkeiten("abdichtungsfolien").find(faehigkeit => faehigkeit.herkunft === HERKUNFT_NDS);
        expect(nds?.einheiten.map(eintrag => eintrag.einheit.name)).toEqual(expect.arrayContaining(["Einsatztauchgruppe", "Gruppe Strömungsrettung"]));
        expect(FAEHIGKEITEN.every(faehigkeit => faehigkeit.name !== "")).toBe(true);
    });
});
