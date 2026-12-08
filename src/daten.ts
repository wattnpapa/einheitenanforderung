// Inhalt einer Kräfteanforderung. Die Felder folgen dem Vordruck
// „Kräfteanforderung“ des THW, ergänzt um die Felder der Ticketmaske
// (Thema, Priorität, Status, Bedarf/Fähigkeiten, Ressource, Einsatzbeginn,
// Einsatzdauer, Logistik, Führung und Verbindung, S-Funktion, Kürzel, Empfänger).

/** Eine angeforderte Einheit oder Fähigkeit. */
export interface Position {
    /** Anzahl, z. B. „2“. */
    anzahl?: string;
    /** Bezeichnung der Einheit, möglichst ausgeschrieben. */
    einheit?: string;
    /** Was die Einheit konkret tun soll, und nötige Sonderausstattung. */
    aufgabe?: string;
}

/** Stellen, an die eine Anforderung gehen kann („Anforderung an“). */
export const STELLEN_AN = ["OV", "RSt", "LV", "THW-Leitung", "sonstige"] as const;
/** Stellen, von denen eine Anforderung ausgeht („Anforderung durch“). */
export const STELLEN_DURCH = ["OV", "RSt", "LV", "THW-Leitung", "sonstige"] as const;
/** Unterstellung in der Einsatzstruktur. */
export const UNTERSTELLUNG_EINSATZ = ["KatS-Behörde / Stab HVB", "TEL", "THW-FüSt", "sonstige"] as const;
/** Unterstellung in der Behördenstruktur. */
export const UNTERSTELLUNG_BEHOERDE = ["OV", "RSt", "LV", "THW-Leitung"] as const;
/** Art der Ressource wie in der Ticketmaske. */
export const RESSOURCENARTEN = ["Personal und Material", "Personal", "Material"] as const;
/** Art des Vorgangs („Tracker“ der Ticketmaske). */
export const ARTEN = ["Anforderung", "Verfügbarkeitsabfrage"] as const;
export const PRIORITAETEN = ["Niedrig", "Normal", "Hoch", "Dringend", "Sofort"] as const;

/**
 * Was auf der Anforderung steht. Alle Felder sind optional; was fehlt, bleibt
 * leer. Zeilenumbrüche („\n“) im Text bleiben erhalten.
 */
export interface AnforderungDaten {
    // ---- Kopf ----
    /** Anforderungsnummer, z. B. „BR-162“. */
    nummer?: string;
    /** „Anforderung“ oder „Verfügbarkeitsabfrage“. */
    art?: string;
    thema?: string;
    prioritaet?: string;
    status?: string;
    datum?: string;
    uhrzeit?: string;

    // ---- Anforderung an ----
    /** Einer aus `STELLEN_AN`. */
    anArt?: string;
    anName?: string;
    /** Funktion beim Empfänger, z. B. „S3“. */
    anEmpfaenger?: string;
    anTelefon?: string;
    anEmail?: string;

    // ---- Anforderung durch ----
    /** Einer aus `STELLEN_DURCH`. */
    durchArt?: string;
    durchName?: string;
    durchBearbeiter?: string;
    /** S-Funktion des Erstellers, z. B. „S1 – Personal/Innerer Dienst“. */
    durchFunktion?: string;
    durchKuerzel?: string;
    durchTelefon?: string;
    durchEmail?: string;

    // ---- Bedarfsträger / Anforderer ----
    bedarfstraeger?: string;
    bedarfSachbearbeiter?: string;
    bedarfTelefon?: string;
    bedarfEmail?: string;

    // ---- Inhalt ----
    lage?: string;
    auftrag?: string;
    /** Bedarf als Fähigkeiten beschrieben. */
    faehigkeiten?: string;
    /** Einer aus `RESSOURCENARTEN`. */
    ressourcenart?: string;
    positionen?: readonly Position[];

    // ---- Ort und Zeiten ----
    einsatzort?: string;
    einsatzbeginnDatum?: string;
    einsatzbeginnUhrzeit?: string;
    eintreffenAb?: string;
    eintreffenBis?: string;
    einsatzdauer?: string;

    // ---- Auflagen, Logistik ----
    auflagen?: string;
    namentlich?: string;
    verbleib?: string;
    logistik?: string;

    // ---- Unterstellung ----
    /** Einer aus `UNTERSTELLUNG_EINSATZ`. */
    einsatzstrukturArt?: string;
    einsatzstrukturName?: string;
    einsatzstrukturTelefon?: string;
    einsatzstrukturEmail?: string;
    /** Einer aus `UNTERSTELLUNG_BEHOERDE`. */
    behoerdenstrukturArt?: string;
    behoerdenstrukturName?: string;
    behoerdenstrukturTelefon?: string;
    behoerdenstrukturEmail?: string;

    fuehrung?: string;

    // ---- Meldung vor Ort ----
    meldungBisDatum?: string;
    meldungBisUhrzeit?: string;
    meldungBei?: string;
    meldungAnsprechpartner?: string;
    meldungAdresse?: string;
    meldungTelefon?: string;
    meldungEmail?: string;

    // ---- Rückmeldung aus der abgebenden Struktur ----
    rueckmeldungBis?: string;
    rueckmeldungAn?: string;

    // ---- Abschluss ----
    verfasser?: string;
    abgesandtAn?: string;
    abgesandtAm?: string;
    abgesandtDurch?: string;

    /**
     * Die Anforderung gehört zu einer Übung. Jede Seite trägt dann quer das
     * Wasserzeichen „ÜBUNG“ und die Fußzeile nennt es.
     */
    uebung?: boolean;
}
