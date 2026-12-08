// Einheiten und Verbände nach dem Einsatzkonzept Katastrophenschutz
// Niedersachsen 2017 (Sanität und Betreuung, Wasserrettung), mit Stärke,
// Fahrzeugen und den dort genannten Aufgaben und Fähigkeiten. Von Hand aus
// dem Konzept übertragen.

export interface KonzeptEinheit {
    name: string;
    /** Führer, Unterführer, Mannschaft. */
    staerke?: readonly [number, number, number];
    fahrzeuge: readonly string[];
    /** Einsatztaktischer Wert oder Kurzbeschreibung. */
    wert?: string;
    faehigkeiten: readonly string[];
}

const WASSERRETTUNG = [
    "Rettung von Menschen und Tieren aus Wassergefahren",
    "Suche und Ortung von Menschen und Tieren (z. B. mittels Sonar, UAV)",
    "Technische Hilfeleistungen auf dem Wasser",
    "Sicherstellung der sanitätsdienstlichen Versorgung auf und über das Wasser",
    "Verletztentransporte unter medizinischer Versorgung",
    "Evakuierung und/oder Versorgung der Bevölkerung aus gefährdeten oder direkt betroffenen Gebieten, Fähraufgaben",
    "Sicherung und Bergung von Sachwerten",
    "Beseitigung von Treibgut auf und am Wasser",
    "Wasserseitiger Transport von Einsatzkräften und Material",
    "Unterstützung bei wasserseitigen Löschmaßnahmen",
    "Unterstützung anderer Fachdienste bei der Bekämpfung/Eindämmung von Schäden durch wassergefährdende Stoffe",
    "Unterstützung bei Bau und Betrieb von schwimmenden Lösch-/Arbeitsplattformen",
    "Damm-/Deichsicherungsarbeiten u. a. mit Wasserfahrzeugen",
    "Fachgerechter Sandsackverbau",
    "Aufkadungen von Deichen, Dämmen und Notdämmen",
    "Faschinenbau, Quellkadenbau, Beseitigung von Auskolkungen",
    "Beobachtung gefährdeter Dämme, Deiche, temporärer Schutzwände, Unterstützung von Deichläufern",
    "Freischleppen auf dem Wasser",
    "Absperren und Lotsendienste",
    "Absicherung von Unfallstellen",
    "Sonstige Hilfsmaßnahmen in, an und auf dem Wasser"
] as const;

const ZUGTRUPP = [
    "Führung der unterstellten Einheiten",
    "Einrichten und Betrieb einer Führungsstelle",
    "Sichtung/Erkundung im Schadensgebiet und Abgabe von Lagemeldungen",
    "Erkundung geeigneter Orte für Bereitstellungsräume, Behandlungsplätze und Notunterkünfte",
    "Einrichtung und Betrieb von Meldeköpfen und Lotsenstellen",
    "Erkundung, Vorbereitung, Einrichtung und Unterstützung des Betriebes von Bereitstellungsräumen (Infrastruktur, Versorgung, Verpflegung)"
] as const;

export const NDS_EINHEITEN: readonly KonzeptEinheit[] = [
    {
        name: "Einsatzzug Sanität und Betreuung", staerke: [3, 4, 24],
        fahrzeuge: ["ELW 1", "2 GW San", "GW Betreuung", "3 MTW"],
        wert: "Versorgung von 25 Verletzten oder Betreuung von 250 Personen über 24 Stunden",
        faehigkeiten: [
            "Sanitätsdienstliche Maßnahmen zur Abwendung lebensbedrohlicher Zustände und zur Herstellung der Transportfähigkeit",
            "Einrichten und Betreiben von zwei Behandlungsstellen mit je fünf Plätzen (Sichtungskategorien 1 und 2)",
            "Betreuung und Registrierung hilfsbedürftiger Menschen",
            "Unterkunft und Betreuung Betroffener",
            "Erkundung von Einsatzstellen, Sammelplätzen und Bereitstellungsräumen"
        ]
    },
    {
        name: "Zugtrupp (Einsatzzug Sanität und Betreuung)", staerke: [1, 1, 2], fahrzeuge: ["ELW 1"],
        faehigkeiten: ["Führung des Einsatzzuges", "Erkundung von Einsatzstellen, Sammelplätzen und Bereitstellungsräumen"]
    },
    {
        name: "Sanitätsgruppe", staerke: [1, 1, 7], fahrzeuge: ["GW San", "MTW"],
        faehigkeiten: [
            "Sanitätsdienstliche Maßnahmen zur Abwendung lebensbedrohlicher Zustände und zur Herstellung der Transportfähigkeit",
            "Einrichten und Betreiben einer Behandlungsstelle mit fünf Plätzen (Sichtungskategorien 1 und 2)",
            "Mitwirkung im Fachdienst Betreuung"
        ]
    },
    {
        name: "Betreuungsgruppe", staerke: [0, 1, 8], fahrzeuge: ["GW Betreuung", "MTW"],
        faehigkeiten: [
            "Betreuung und Registrierung hilfsbedürftiger Menschen",
            "Unterkunft und Betreuung Betroffener, Unterkunftsmaterial für ortsfeste Unterkünfte",
            "Betreuungsaufgaben im Zugeinsatz und in Verbänden (Behandlungsplatz, Betreuungsplatz)"
        ]
    },
    {
        name: "Wasserrettungszug", staerke: [1, 9, 18],
        fahrzeuge: ["ELW 1", "2 GW Wasserrettung", "2 GW Tauchen", "4 MZB"],
        wert: "Rettung von Menschen und Tieren und Bergung von Sachgütern aus Wasser- und Eisgefahr, Durchführung von Tauchaufgaben",
        faehigkeiten: [
            "Rettung von Menschen und Tieren und Bergung von Sachgütern aus Wasser- und Eisgefahr",
            "Durchführung von Tauchaufgaben",
            "Sanitätsdienstliche Versorgung auf dem Wasser",
            "Land- und wasserseitige Deichsicherung (Folienverlegung)",
            "Transport von Menschen und Material auf dem Wasserweg",
            "Versorgung vom Wasser eingeschlossener Bevölkerungsteile auf dem Wasserweg",
            "Durchführung logistischer Aufgaben auf dem Wasser",
            "Unterstützung anderer Fachdienste bei der Durchführung ihrer Aufgaben",
            "Absicherung anderer Einsatzkräfte bei Arbeiten am Wasser"
        ]
    },
    { name: "Zugtrupp (Wasserrettungszug)", staerke: [1, 1, 2], fahrzeuge: ["ELW 1"], faehigkeiten: ZUGTRUPP },
    { name: "Wasserrettungsgruppe", staerke: [0, 4, 8], fahrzeuge: ["2 GW Wasserrettung", "2 MZB"], faehigkeiten: WASSERRETTUNG },
    {
        name: "Einsatztauchgruppe", staerke: [0, 4, 8], fahrzeuge: ["2 GW Tauchen", "2 MZB"],
        wert: "Kann alle Aufgaben der Wasserrettungsgruppe ausführen, sofern sie nicht im taucherischen Einsatz gebunden ist",
        faehigkeiten: [
            "Rettung von Menschen und Tieren aus Wassergefahren",
            "Suche und Ortung von Menschen und Tieren unter Wasser",
            "Sicherung und Bergung von Sachwerten unter Wasser",
            "Technische Arbeiten unter Wasser",
            "Einbringen und Verlegen von Abdichtungsfolien bei der Deichsicherung"
        ]
    },
    {
        name: "Führungsgruppe", staerke: [4, 3, 2], fahrzeuge: ["FüKW", "KdoW"],
        wert: "Führt bis zu drei Behandlungsplätze 50 oder drei Betreuungsplätze 500 oder mehrere Züge",
        faehigkeiten: ["Führung von Verbänden (Behandlungsplatz 50, Betreuungsplatz 500)", "Führung mehrerer Züge Sanität und Betreuung oder Wasserrettung", "Übernahme einer Abschnittsleitung"]
    },
    {
        name: "Gruppe Logistik und Technik", staerke: [0, 1, 8],
        fahrzeuge: ["GW Logistik groß", "GW Logistik klein", "Anhänger Stromerzeuger 40 kVA", "MTW"],
        faehigkeiten: ["Technik und Material für den Einsatz des Behandlungsplatzes 50, des Betreuungsplatzes 500 und des Wasserrettungszuges", "Stromerzeugung 40 kVA"]
    },
    {
        name: "Verpflegungsgruppe", staerke: [0, 1, 8], fahrzeuge: ["GW Verpflegung", "MTW", "Feldkochherd", "Kühlanhänger"],
        faehigkeiten: ["Verpflegung für mindestens 250 Personen (zu betreuende Personen und Einheiten des Katastrophenschutzes)"]
    },
    {
        name: "Staffel Psychosoziale Notfallversorgung", staerke: [0, 1, 4], fahrzeuge: ["MTW"],
        faehigkeiten: ["Betreuung traumatisierter Einsatzkräfte und Betroffener nach seelisch stark belastenden Ereignissen"]
    },
    {
        name: "Patiententransportstaffel", staerke: [0, 1, 5], fahrzeuge: ["3 KTW"],
        wert: "Zwei Staffeln bilden eine Patiententransportgruppe 12 mit sechs KTW",
        faehigkeiten: ["Transport von bis zu sechs Verletzten", "Überörtliche Transportaufgaben", "Transporte auf nicht befestigten Straßen (Allrad)"]
    },
    {
        name: "Gruppe Strömungsrettung", staerke: [0, 2, 10], fahrzeuge: ["2 GW Wasserrettung (mit Satz Strömungsrettung)", "2 MZB", "Raft"],
        wert: "Verfügt im Übrigen über die Fähigkeiten einer Wasserrettungsgruppe",
        faehigkeiten: [
            "Rettung von Menschen und Tieren aus Wassergefahren mit speziellen Techniken, z. B. Seiltechnik",
            "Evakuierung und/oder Versorgung der Bevölkerung aus Gebieten mit erhöhten Strömungsgeschwindigkeiten",
            "Bau von Deich-/Dammerhöhungen und Notdämmen",
            "Einbringen und Verlegen von Abdichtungsfolien bei der Deichsicherung",
            "Absicherung von Einsatzkräften beim Arbeiten am Wasser",
            "Arbeiten in starker Strömung, z. B. bei Hochwasser oder Starkregen"
        ]
    },
    {
        name: "Gruppe Spezialtaucher", staerke: [0, 1, 11], fahrzeuge: ["GW Tauchen", "MTW"],
        faehigkeiten: [
            "Rettung von Menschen und Tieren aus Wassergefahren",
            "Suche und Ortung von Menschen und Tieren",
            "Sicherung und Bergung von Sachwerten",
            "Technische Arbeiten unter Wasser",
            "Einbringen und Verlegen von Abdichtungsfolien bei der Deichsicherung",
            "Tauchen in überfluteten Gebäuden",
            "Arbeiten in kontaminierten Gewässern"
        ]
    },
    {
        name: "Gerätegruppe (Wasserrettung)", staerke: [0, 2, 10], fahrzeuge: ["2 GW Technik", "2 MZB"],
        wert: "Unterstützt die Einheiten der Wasserrettung mit speziellen technischen Geräten",
        faehigkeiten: WASSERRETTUNG
    },
    {
        name: "Behandlungsplatz 50 Niedersachsen", fahrzeuge: [],
        wert: "Zwei Einsatzzüge Sanität und Betreuung, Führungsgruppe, Gruppe Logistik und Technik",
        faehigkeiten: ["Medizinische Versorgung von 50 Patienten pro Stunde mit zwei Durchläufen"]
    },
    {
        name: "Betreuungsplatz 500 Niedersachsen", fahrzeuge: [],
        faehigkeiten: ["Betreuung von 500 Personen"]
    }
];
