// Beispiel-PDFs nach ausgabe/: eine ausgefüllte, eine leere und eine lange Anforderung.
import { mkdirSync, writeFileSync } from "node:fs";
import { jsPDF } from "jspdf";
import { zeichneAnforderung } from "../dist/index.js";

const beispiel = {
    nummer: "BR-162", art: "Anforderung", thema: "Pumparbeiten Schöpfwerk Ehstensiel", prioritaet: "Normal", status: "Neu",
    datum: "08.12.2026", uhrzeit: "14:30",
    anArt: "RSt", anName: "Regionalstelle Oldenburg", anEmpfaenger: "S3", anTelefon: "0441 212141-0", anEmail: "Poststelle.RSt_Oldenburg@thw.de",
    durchArt: "sonstige", durchName: "THW-Führungsstelle Wesermarsch", durchBearbeiter: "Muster", durchFunktion: "S1 – Personal/Innerer Dienst", durchKuerzel: "MM",
    durchTelefon: "0555 123456", durchEmail: "fuest@example.org",
    bedarfstraeger: "Landkreis Wesermarsch, Stab HVB", bedarfSachbearbeiter: "Beispiel", bedarfTelefon: "0555 654321",
    lage: "Anhaltender Starkregen, Binnenentwässerung überlastet. Das Schöpfwerk Ehstensiel ist ausgefallen, der Pegel im Sieltief steigt um 5 cm je Stunde.",
    auftrag: "Entlastung des Sieltiefs durch Pumparbeiten über den Deich, Förderleistung mindestens 15 000 l/min, im Schichtbetrieb.",
    faehigkeiten: "Pumparbeiten mit Großpumpe (mittel); Beleuchten (mittel) der Einsatzstelle; Elektroarbeiten (Betrieb, mittel) für die Pumpen.",
    ressourcenart: "Personal und Material",
    positionen: [
        { anzahl: "2", einheit: "Fachgruppe Wasserschaden/Pumpen (B)", aufgabe: "Pumpstrecke über den Deich, je 15 000 l/min. Sonderausstattung: 400 m F-Schlauch zusätzlich." },
        { anzahl: "1", einheit: "Fachgruppe Elektroversorgung", aufgabe: "Einspeisung der Elektropumpen, Netzersatzanlage 200 kVA." },
        { anzahl: "1", einheit: "Wasserrettungsgruppe (Einsatzkonzept Niedersachsen)", aufgabe: "Absicherung der Kräfte bei Arbeiten am Wasser." }
    ],
    einsatzort: "Schöpfwerk Ehstensiel, 26939 Ovelgönne", einsatzbeginnDatum: "09.12.2026", einsatzbeginnUhrzeit: "08:00",
    eintreffenAb: "09.12.2026, 06:00 Uhr", eintreffenBis: "09.12.2026, 07:30 Uhr", einsatzdauer: "6 Tage zzgl. An- und Abmarsch",
    auflagen: "Ruhezeiten nach dem Anmarsch und vor dem Rückmarsch sind eingeplant.", namentlich: "keine", verbleib: "Pumpen und Schläuche verbleiben bis Einsatzende an der Einsatzstelle.",
    logistik: "Unterbringung in der Sporthalle Ovelgönne, Verpflegung über den Bereitstellungsraum.",
    einsatzstrukturArt: "THW-FüSt", einsatzstrukturName: "THW-Führungsstelle Wesermarsch", einsatzstrukturTelefon: "0555 123456",
    behoerdenstrukturArt: "RSt", behoerdenstrukturName: "Regionalstelle Oldenburg", behoerdenstrukturTelefon: "0441 212141-0",
    fuehrung: "Anfahrt über die B 212, Meldekopf am Feuerwehrhaus Ovelgönne. Digitalfunk TMO-Gruppe nach Zuweisung am Meldekopf.",
    meldungBisDatum: "09.12.2026", meldungBisUhrzeit: "07:30", meldungBei: "Meldekopf Feuerwehrhaus Ovelgönne", meldungAnsprechpartner: "Leiter Meldekopf",
    meldungAdresse: "Hauptstraße 1, 26939 Ovelgönne", meldungTelefon: "0555 111222",
    rueckmeldungBis: "08.12.2026, 18:00 Uhr", rueckmeldungAn: "THW-Führungsstelle Wesermarsch, S1",
    verfasser: "Muster, S1", abgesandtAn: "RSt Oldenburg", abgesandtAm: "08.12.2026, 14:45 Uhr", abgesandtDurch: "Fernmelder Beispiel"
};

mkdirSync("ausgabe", { recursive: true });
const schreibe = (name, daten, optionen = {}) => {
    const pdf = new jsPDF({ unit: "mm", format: "a4", compress: true });
    const satz = zeichneAnforderung(pdf, daten, { rueckmeldung: true, ...optionen });
    writeFileSync(`ausgabe/${name}.pdf`, Buffer.from(pdf.output("arraybuffer")));
    console.log(`${name}.pdf: ${satz.seiten.length} Seiten, ${satz.schriftgroesse} pt`);
};
schreibe("beispiel", beispiel);
schreibe("uebung", { ...beispiel, uebung: true });
schreibe("leer", {});
schreibe("lang", { ...beispiel, lage: Array.from({ length: 40 }, (_, i) => `Absatz ${i + 1}: ${beispiel.lage}`).join("\n") });
