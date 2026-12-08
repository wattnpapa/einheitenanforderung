// Erzeugt von scripts/einheiten-weitere.mjs aus den Beispielbögen des
// Erfassungsbogens. Nicht von Hand ändern.

export interface WeitereEinheit {
    /** Herkunft, z. B. „Katastrophenschutz Niedersachsen“. */
    gruppe: string;
    name: string;
    fachdienst?: string;
    /** Führer, Unterführer, Mannschaft. */
    staerke: readonly [number, number, number];
    fahrzeuge: readonly string[];
    quelle?: string;
}

export const WEITERE_EINHEITEN: readonly WeitereEinheit[] = [
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Bergrettungszug (BRZ)",
        "staerke": [
            2,
            3,
            23
        ],
        "fahrzeuge": [
            "KdoW (Bergrettung)",
            "3 Bergrettungsfahrzeug gl."
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Einsatzeinheit Behandlung (EE-B)",
        "staerke": [
            3,
            5,
            24
        ],
        "fahrzeuge": [
            "KdoW",
            "MTW",
            "2 GW-San",
            "2 KTW",
            "GW-Bt/Log",
            "GW-Technik"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Einsatzeinheit Erstversorgung (EE-EV)",
        "staerke": [
            3,
            5,
            24
        ],
        "fahrzeuge": [
            "KdoW",
            "MTW",
            "2 GW-San",
            "2 KTW",
            "GW-Bt/Log",
            "GW-Technik"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Führungseinheit (FüE)",
        "staerke": [
            4,
            3,
            5
        ],
        "fahrzeuge": [
            "KdoW",
            "ELW 1",
            "GW-T/GW-L",
            "2 MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Luftkrankentransporttrupp (LKT)",
        "staerke": [
            1,
            1,
            1
        ],
        "fahrzeuge": [
            "RTH"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Rettungshundestaffel (RHS)",
        "staerke": [
            0,
            1,
            6
        ],
        "fahrzeuge": [
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Veterinärzug (VetZ)",
        "staerke": [
            2,
            0,
            18
        ],
        "fahrzeuge": [
            "Lkw"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Wasserrettungszug (WRZ)",
        "staerke": [
            1,
            4,
            16
        ],
        "fahrzeuge": [
            "KdoW",
            "GW-W",
            "GW-StrR",
            "GW-Boot",
            "GW-Tauchen",
            "MTW",
            "Anh Boot",
            "Anh Tauchen"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Zug Brandbekämpfung (ZBB)",
        "staerke": [
            1,
            3,
            16
        ],
        "fahrzeuge": [
            "KdoW",
            "2 (H)LF 20/16",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Zug Gefahrstoff (ZG)",
        "staerke": [
            1,
            5,
            15
        ],
        "fahrzeuge": [
            "KdoW",
            "(H)LF 20/16",
            "GW-G/AB-G",
            "RW",
            "GW-AS/AB-AS",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Zug Hochwasser (ZHW)",
        "staerke": [
            1,
            4,
            13
        ],
        "fahrzeuge": [
            "KdoW",
            "(H)LF 20/16",
            "RW",
            "MTW",
            "GW-T/GW-L"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Zug Löschwasserversorgung (ZLW)",
        "staerke": [
            1,
            4,
            13
        ],
        "fahrzeuge": [
            "KdoW",
            "2 LF-KatS",
            "SW 2000",
            "AB-Schlauch/GW-L",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Zug Messen und Dekontamination (ZMD)",
        "staerke": [
            1,
            4,
            16
        ],
        "fahrzeuge": [
            "KdoW",
            "MTW",
            "Dekon-LKW P",
            "ABC-ErkKW",
            "(H)LF 10/20"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Baden-Württemberg",
        "name": "Zug Technische Hilfe (ZTH)",
        "staerke": [
            1,
            3,
            12
        ],
        "fahrzeuge": [
            "KdoW",
            "(H)LF 20/16",
            "RW",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "Spezialkomponente „ABC-Abwehr” (Feuerwehr-Hilfeleistungskontingent ABC-Abwehr)",
        "staerke": [
            2,
            10,
            39
        ],
        "fahrzeuge": [
            "2 ELW",
            "2 HLF 20/16",
            "RTW",
            "GW-Gefahrgut",
            "RW",
            "GW-Dekon-P",
            "CBRN-ErkW",
            "GW-AS",
            "GW-AL",
            "LKW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "Grundkomponente „Führung/Verbindung” (Feuerwehr-Hilfeleistungskontingent (Grundkomponenten))",
        "staerke": [
            7,
            1,
            7
        ],
        "fahrzeuge": [
            "2 KdoW",
            "GW-IuK",
            "2 Kraftrad"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "Spezialkomponente „Hochwasser/Pumpen” (Feuerwehr-Hilfeleistungskontingent Hochwasser/Pumpen)",
        "staerke": [
            3,
            6,
            42
        ],
        "fahrzeuge": [
            "ELW",
            "2 KdoW",
            "4 HLF 20/16",
            "RW",
            "Anh Lichtmast",
            "GW-Hochwasser"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "Grundkomponente „Logistik” (Feuerwehr-Hilfeleistungskontingent (Grundkomponenten))",
        "staerke": [
            0,
            1,
            11
        ],
        "fahrzeuge": [
            "2 MZF",
            "GW-Verpflegung",
            "Anh VPA",
            "LKW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "Grundkomponente „Personal” (2 Löschzüge) (Feuerwehr-Hilfeleistungskontingent Standard)",
        "staerke": [
            3,
            6,
            25
        ],
        "fahrzeuge": [
            "ELW",
            "2 KdoW",
            "4 HLF 20/16"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "Grundkomponente „Sanitätsdienst” (Eigenschutz) (Feuerwehr-Hilfeleistungskontingent (Grundkomponenten))",
        "staerke": [
            0,
            1,
            1
        ],
        "fahrzeuge": [
            "RTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "Spezialkomponente „Sturmschaden/Dachsicherung” (Feuerwehr-Hilfeleistungskontingent Sturmschaden/Dachsicherung)",
        "staerke": [
            3,
            9,
            39
        ],
        "fahrzeuge": [
            "ELW",
            "2 KdoW",
            "4 HLF 20/16",
            "2 DLA 23/12",
            "RW",
            "LKW",
            "MZF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "Grundkomponente „Unterkunft” (Feuerwehr-Hilfeleistungskontingent (Grundkomponenten))",
        "staerke": [
            0,
            1,
            6
        ],
        "fahrzeuge": [
            "2 WLF",
            "Anh Lichtmast"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "Wasserfördersystem Bayern (eigenständiges Kontingent, erster Abmarsch) (Feuerwehr-Hilfeleistungskontingent Wasserfördersystem Bayern)",
        "staerke": [
            1,
            2,
            11
        ],
        "fahrzeuge": [
            "ELW",
            "KdoW",
            "HLF 20/16",
            "WLF",
            "LKW",
            "Anh Lichtmast"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "SEG Bt — Betreuungstrupp für soziale Betreuung (BRK Schnell-Einsatz-Gruppe Betreuung (SEG Bt))",
        "staerke": [
            0,
            1,
            11
        ],
        "fahrzeuge": [
            "2 Bt-Kombi"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "SEG Bt — Verpflegungstrupp (BRK Schnell-Einsatz-Gruppe Betreuung (SEG Bt))",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "BtLKW",
            "FKH"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Bayern",
        "name": "SEG San (Arzttrupp/Transporttrupp) (BRK Schnell-Einsatz-Gruppe Sanitätsdienst (SEG San))",
        "staerke": [
            1,
            1,
            8
        ],
        "fahrzeuge": [
            "ATrKW",
            "2 KTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "DekonG-Gruppe (ABC-Dienst (landesweit))",
        "fachdienst": "ABC-Dienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "Dekon Lkw G"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "DekonP-Gruppe (ABC-Dienst (landesweit))",
        "fachdienst": "ABC-Dienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "Dekon Lkw P"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Erkundungs-Trupp (ABC-Dienst (landesweit))",
        "fachdienst": "ABC-Dienst",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "ABC-ErkKW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Messleitfahrzeug (ABC-Dienst (landesweit))",
        "fachdienst": "ABC-Dienst",
        "staerke": [
            1,
            0,
            3
        ],
        "fahrzeuge": [
            "MLK"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Betreuungs-Gruppe (Betreuungsplatz 500 (BTP 500))",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "Bt-Kombi"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Führungs-Trupp (Betreuungsplatz 500 (BTP 500))",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            1,
            1,
            4
        ],
        "fahrzeuge": [
            "KdoW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Logistik-Gruppe (Betreuungsplatz 500 (BTP 500))",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            0,
            3
        ],
        "fahrzeuge": [
            "GW Log Bt"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Transportgruppe (Betreuungsplatz 500 (BTP 500))",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            0,
            2
        ],
        "fahrzeuge": [
            "KTW Typ B"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Verpflegungs-Gruppe (Betreuungsplatz 500 (BTP 500))",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "GW Bt",
            "FKH"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Löschgruppe (Feuerwehr-Bereitschaft (FwB))",
        "fachdienst": "Brandschutzdienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "LF KatS"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Schlauchtrupp (Feuerwehr-Bereitschaft (FwB))",
        "fachdienst": "Brandschutzdienst",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "SW KatS"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Betreuungsgruppe (Behandlungsplatz 25 (BHP 25))",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "Bt-Kombi"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Führungs-Trupp (Behandlungsplatz 25 (BHP 25))",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "KdoW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Führungs-Trupp (Patiententransportzug 10 (PTZ 10))",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            1,
            1,
            1
        ],
        "fahrzeuge": [
            "KdoW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Gruppe Technik und Sicherheit (Behandlungsplatz 25 (BHP 25))",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "Lkw TeSi"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Logistik-Trupp (Behandlungsplatz 25 (BHP 25))",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            0,
            1,
            1
        ],
        "fahrzeuge": [
            "GW Beh"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Sanitäts-Gruppe (Behandlungsplatz 25 (BHP 25))",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW San"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Berlin",
        "name": "Verletztentransport-Trupp (Patiententransportzug 10 (PTZ 10))",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            0,
            1,
            1
        ],
        "fahrzeuge": [
            "KTW Typ B"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Brandenburg",
        "name": "Brandschutzeinheit (BSE)",
        "fachdienst": "Brandschutz",
        "staerke": [
            5,
            13,
            55
        ],
        "fahrzeuge": [
            "ELW 2",
            "2 ELW 1",
            "4 LF 20",
            "2 LF 16-TS",
            "2 TLF 24/50",
            "DLK 23/12",
            "2 SW 2000-Tr",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Brandenburg",
        "name": "Gefahrstoffeinheit (GSE)",
        "fachdienst": "Gefahrstoffschutz",
        "staerke": [
            1,
            7,
            24
        ],
        "fahrzeuge": [
            "ELW 1",
            "2 GW-G",
            "GW-Mess",
            "GW-Dekon",
            "LF 20",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Brandenburg",
        "name": "Schnelleinsatzeinheit-Sanität (SEE-San)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            1,
            10,
            27
        ],
        "fahrzeuge": [
            "ELW 1",
            "NEF",
            "2 RTW",
            "3 KTW",
            "KTW-B",
            "GKTW",
            "GW-San"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Brandenburg",
        "name": "Schnelleinsatzeinheit-Versorgung Energie (SEE-VE)",
        "fachdienst": "Versorgung",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-Li",
            "WLF",
            "NEA 200 kVA"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Brandenburg",
        "name": "Schnelleinsatzgruppe-Betreuung (SEG-Bt)",
        "fachdienst": "Betreuung",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "GW-Bt",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Brandenburg",
        "name": "Schnelleinsatzgruppe-Führungsunterstützung (SEG-Fü)",
        "fachdienst": "Führung",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "ELW 2",
            "ELW 1",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Brandenburg",
        "name": "Schnelleinsatzgruppe-Verpflegung (SEG-V)",
        "fachdienst": "Betreuung",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "GW-V",
            "LKW",
            "MTW",
            "FKH"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Brandenburg",
        "name": "Schnelleinsatzgruppe-Wassergefahren (SEG-W)",
        "fachdienst": "Bergung, Teilbereich Wassergefahren",
        "staerke": [
            0,
            2,
            8
        ],
        "fahrzeuge": [
            "GW-W",
            "MZB",
            "RTB",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "1. Löschgruppe",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "LF 10/6"
        ],
        "quelle": "Anlage 2.9"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "2. Löschgruppe",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "LF-KatS"
        ],
        "quelle": "Anlage 2.9"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "ABC-Erkundungstrupp",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "ABC-ErkKW"
        ],
        "quelle": "Anlage 2.12"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Aufnahme",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 2.20"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Auskunft",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 2.20"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Behandlungsgruppe",
        "staerke": [
            0,
            4,
            8
        ],
        "fahrzeuge": [
            "GW-San",
            "KTW"
        ],
        "quelle": "Anlage 2.16"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Betreuungsgruppe",
        "staerke": [
            0,
            3,
            6
        ],
        "fahrzeuge": [
            "2 BtKombi"
        ],
        "quelle": "Anlage 2.18"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Betreuungsstelle 25 (BtSt)",
        "staerke": [
            0,
            5,
            4
        ],
        "fahrzeuge": [
            "BtKombi"
        ],
        "quelle": "Anlage 2.19"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Dekontaminationsgruppe, Trupp 1",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "GW-Dekon P"
        ],
        "quelle": "Anlage 2.14"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Dekontaminationsgruppe, Trupp 2",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "GW-N"
        ],
        "quelle": "Anlage 2.14"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "ELW-2-Trupp",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 2"
        ],
        "quelle": "Anlage 2.8"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Erfassung",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 2.20"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Ergänzungstrupp (ErgTr)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "SW-KatS"
        ],
        "quelle": "Anlage 2.9"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Führung",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 1"
        ],
        "quelle": "Anlage 2.20"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Führungsgruppe TEL",
        "staerke": [
            1,
            4,
            4
        ],
        "fahrzeuge": [
            "ELW 2"
        ],
        "quelle": "Anlage 2.5"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Gefahrstoffgruppe (GefGr)",
        "staerke": [
            0,
            2,
            7
        ],
        "fahrzeuge": [
            "LF 10/6"
        ],
        "quelle": "Anlage 2.13"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Gerätegruppe, Trupp 1",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "GW-G"
        ],
        "quelle": "Anlage 2.13"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Gerätegruppe, Trupp 2",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "TLF 4000"
        ],
        "quelle": "Anlage 2.13"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "GW-IuK-Trupp",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-IuK"
        ],
        "quelle": "Anlage 2.8"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "GW-Taucher-Trupp",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-Taucher"
        ],
        "quelle": "Anlage 2.21"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "IuK-Zentrale (IuKZt)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [],
        "quelle": "Anlage 2.7"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Logistikgruppe (LogGr)",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "LF-KatS"
        ],
        "quelle": "Anlage 2.14"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Messzentrale (GABCMZt)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-IuK"
        ],
        "quelle": "Anlage 2.10"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "MTW-Strömungsrettertrupp",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 2.21"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "SEG Betreuung",
        "staerke": [
            0,
            4,
            8
        ],
        "fahrzeuge": [
            "GW-Technik",
            "MTW"
        ],
        "quelle": "Anlage 2.18"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "SEG Wasserrettung, Trupp 1",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-WR"
        ],
        "quelle": "Anlage 2.21"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "SEG Wasserrettung, Trupp 2",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 2.21"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Strahlenspürtrupp",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "GW-StrSpTr"
        ],
        "quelle": "Anlage 2.12"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Taucher-Trupp",
        "staerke": [
            0,
            2,
            7
        ],
        "fahrzeuge": [
            "GW-Taucher"
        ],
        "quelle": "Anlage 2.21"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Technische Hilfeleistungs-Einheit (THE)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "RW"
        ],
        "quelle": "Anlage 2.22"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Transportgruppe",
        "staerke": [
            0,
            3,
            6
        ],
        "fahrzeuge": [
            "2 KTW",
            "RTW"
        ],
        "quelle": "Anlage 2.16"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Verarbeitung",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 2.20"
    },
    {
        "gruppe": "Katastrophenschutz Hessen",
        "name": "Zugtrupp (ZTr)",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 1"
        ],
        "quelle": "Anlage 2.9"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Betreuungstrupp 100 (BtTr100, in BtGr1)",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "GW-B"
        ],
        "quelle": "Erlass Nr. 4.7, Abb. 8"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Betreuungstrupp 30 (BtTr30, in BtGr2)",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "BtKW",
            "TA-Bt"
        ],
        "quelle": "Erlass Nr. 4.7, Abb. 8"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Betreuungstrupp (BtTr, je Betreuungsgruppe)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "BtGrKW"
        ],
        "quelle": "Erlass Nr. 4.7, Abb. 8"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "CBRN-Unterstützungsgruppe (CBRN-UstgGr)",
        "staerke": [
            0,
            1,
            7
        ],
        "fahrzeuge": [
            "MZF-CSA"
        ],
        "quelle": "Erlass Nr. 4.8, Abb. 9"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Dekontaminationsstaffel (DekonSt)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-Dekon-P",
            "TA-DKS"
        ],
        "quelle": "Erlass Nr. 4.8, Abb. 9"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Erkundungstrupp Luft (ErkTr-L)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "MZF"
        ],
        "quelle": "Erlass Nr. 4.2.2, Abb. 2"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Führungstrupp (FüTr)",
        "staerke": [
            4,
            0,
            0
        ],
        "fahrzeuge": [
            "ELW 1"
        ],
        "quelle": "Erlass Nr. 4.2.1, Abb. 1"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Führungsunterstützungstrupp (FüUstgTr)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 2"
        ],
        "quelle": "Erlass Nr. 4.2.1, Abb. 1"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Gefahrguttrupp (GfGTr)",
        "staerke": [
            0,
            1,
            1
        ],
        "fahrzeuge": [
            "GW-G"
        ],
        "quelle": "Erlass Nr. 4.8, Abb. 9"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Löschgruppe (LGr1/LGr2)",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "LF-KatS"
        ],
        "quelle": "Erlass Nr. 4.3, Abb. 3"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Logistiktrupp 1 (LogTr1)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "GW-KatS",
            "NEA"
        ],
        "quelle": "Erlass Nr. 4.5, Abb. 5"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Logistiktrupp 2 (LogTr2)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "WLF",
            "AB-Logistik",
            "AB-Mulde",
            "NEA"
        ],
        "quelle": "Erlass Nr. 4.5, Abb. 5"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Messtrupp (MTr)",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "CBRN-ErkW"
        ],
        "quelle": "Erlass Nr. 4.8, Abb. 9"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Patiententransportgruppe (PtGr, 5 Patiententransporttrupps)",
        "staerke": [
            0,
            1,
            9
        ],
        "fahrzeuge": [
            "5 KTW"
        ],
        "quelle": "Erlass Nr. 4.4, Abb. 4"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "PSNV-Trupp Betroffene (PSNV-B-Tr)",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "MTW-PSNV"
        ],
        "quelle": "Erlass Nr. 4.6.1, Abb. 6"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "PSNV-Trupp Einsatzkräfte (PSNV-E-Tr)",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [],
        "quelle": "Erlass Nr. 4.6.2, Abb. 7"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Registrierungseinheit (RegE)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTW-RegE"
        ],
        "quelle": "Erlass Nr. 4.10, Abb. 11"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Sanitätsgruppe (SanGr1/SanGr2)",
        "staerke": [
            1,
            1,
            4
        ],
        "fahrzeuge": [
            "GW-San"
        ],
        "quelle": "Erlass Nr. 4.4, Abb. 4"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Verpflegungstransporttrupp (VtTr)",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "MTW-V",
            "TA-V"
        ],
        "quelle": "Erlass Nr. 4.7, Abb. 8"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Verpflegungstrupp (VTr)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "GW-V",
            "FKH"
        ],
        "quelle": "Erlass Nr. 4.7, Abb. 8"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Wasserfördertrupp (WfTr)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "SW-KatS"
        ],
        "quelle": "Erlass Nr. 4.3, Abb. 3"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Wassergefahrengruppe schwer (WGfGr3(s))",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "GW-WGf(s)",
            "MZB(s)"
        ],
        "quelle": "Erlass Nr. 4.9, Abb. 10"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Wassergefahrengruppe (WGfGr1/WGfGr2)",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "GW-WGf",
            "MZB"
        ],
        "quelle": "Erlass Nr. 4.9, Abb. 10"
    },
    {
        "gruppe": "Katastrophenschutz Mecklenburg-Vorpommern",
        "name": "Zugtrupp (ZTr)",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ZTrKW"
        ],
        "quelle": "Erlass Nr. 4.7, Abb. 8"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Aufklärungstrupp Luft",
        "fachdienst": "Führungsdienst",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "Kombi UAV"
        ],
        "quelle": "KatS-StAN NDS 110/4"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Betreuungsgruppe (BTGr)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "GW Bt",
            "MTW Bt",
            "Anh Bt"
        ],
        "quelle": "KatS-StAN NDS 041"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Betreuungstransport- und -leitstaffel",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTWm",
            "Anh Bt"
        ],
        "quelle": "KatS-StAN NDS 060/3"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Energieversorgungsgruppe",
        "fachdienst": "Logistik- und Versorgungsdienst",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "NEA 250",
            "TB Ks"
        ],
        "quelle": "KatS-StAN NDS 090/2"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Erweiterter Trupp Vegetationsbrandbekämpfung (GFFF-V)",
        "fachdienst": "GFFF-V",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "CCFM 3000 Niedersachsen"
        ],
        "quelle": "KatS-StAN NDS 012/2"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Fachgruppe Versorgung und Eigenschutz",
        "fachdienst": "Feuerwehrbereitschaft",
        "staerke": [
            0,
            1,
            10
        ],
        "fahrzeuge": [
            "GW-L1 BtrMt",
            "Anh",
            "GW-L1 Vpf",
            "Anh Kühl",
            "GW-L2 Vers",
            "KTW"
        ],
        "quelle": "KatS-StAN NDS 011/2"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Fachmodul Hochleistungsförderpumpensystem (HFS)",
        "fachdienst": "Brandschutzdienst",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "GW-L2 HFS",
            "WLF",
            "AB HFS",
            "MTW"
        ],
        "quelle": "KatS-StAN NDS 010/3"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Fachmodul Vegetationsbrandbekämpfung",
        "fachdienst": "Brandschutzdienst",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "TSF",
            "WLF",
            "AB VEG"
        ],
        "quelle": "KatS-StAN NDS 010/2"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Führungsgruppe (FüGr)",
        "fachdienst": "Führungsdienst",
        "staerke": [
            5,
            2,
            2
        ],
        "fahrzeuge": [
            "FüKW",
            "KdoW",
            "Anh Zelt"
        ],
        "quelle": "KatS-StAN NDS 110/1"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Geräteeinheit mobiles Hochwasserschutzsystem",
        "fachdienst": "Geräteeinheiten Hochwasserschutz",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "Transportfahrzeug",
            "UslG"
        ],
        "quelle": "KatS-StAN NDS 120/2"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Geräteeinheit Sandsackfüllmaschine",
        "fachdienst": "Geräteeinheiten Hochwasserschutz",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "Zugfahrzeug",
            "SFM",
            "Anh Trsp"
        ],
        "quelle": "KatS-StAN NDS 120/1"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Löschgruppe Katastrophenschutz (LG KatS)",
        "fachdienst": "Feuerwehrbereitschaft",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "LF KatS"
        ],
        "quelle": "KatS-StAN NDS 011/3"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Logistik- und Technikgruppe",
        "fachdienst": "Logistik- und Versorgungsdienst",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "Kombi-L",
            "GW L gr",
            "Anh Log",
            "GW L kl",
            "NEA",
            "Anh Tank"
        ],
        "quelle": "KatS-StAN NDS 090/1"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Logistiktrupp schwer",
        "fachdienst": "Logistik- und Versorgungsdienst",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "WLF",
            "AB Mulde",
            "AB Logistik",
            "Anh",
            "UslG"
        ],
        "quelle": "KatS-StAN NDS 090/3"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Melde- und Lotsentrupp",
        "fachdienst": "Führungsdienst",
        "staerke": [
            0,
            0,
            3
        ],
        "fahrzeuge": [
            "3 Krad"
        ],
        "quelle": "KatS-StAN NDS 110/3"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Patiententransportstaffel",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "3 KTW"
        ],
        "quelle": "KatS-StAN NDS 040/1"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Registrierungsstaffel",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "KatS-StAN NDS 060/2"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Sanitätsgruppe (SanGr)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            1,
            1,
            7
        ],
        "fahrzeuge": [
            "GW San",
            "MTW"
        ],
        "quelle": "KatS-StAN NDS 041"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Staffel Logistik Schlauch",
        "fachdienst": "Feuerwehrbereitschaft",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-L2 SW"
        ],
        "quelle": "KatS-StAN NDS 011/3"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Staffel Logistik Wasserentnahme (GFFF-V)",
        "fachdienst": "GFFF-V",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW GFFF-V"
        ],
        "quelle": "KatS-StAN NDS 012/2"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Staffel Logistik Wasserentnahme",
        "fachdienst": "Feuerwehrbereitschaft",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-L2"
        ],
        "quelle": "KatS-StAN NDS 011/5"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Staffel Psychosoziale Notfallversorgung (PSNV)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "KatS-StAN NDS 049/1"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Staffel Strömungsrettung (StrRSt)",
        "fachdienst": "Wasserrettung",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW StrR",
            "MZB KatS",
            "Raft"
        ],
        "quelle": "KatS-StAN NDS 025/1"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Staffel Wasserrettung (WRSt)",
        "fachdienst": "Wasserrettung",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW WR",
            "MZB KatS"
        ],
        "quelle": "KatS-StAN NDS 025/1"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Transporttrupp Bus 50",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            0,
            3
        ],
        "fahrzeuge": [
            "KOM",
            "Anh"
        ],
        "quelle": "KatS-StAN NDS 060/4"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Trupp Technische Hilfe",
        "fachdienst": "Feuerwehrbereitschaft",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "RW"
        ],
        "quelle": "KatS-StAN NDS 011/4"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Trupp Vegetationsbrandbekämpfung",
        "fachdienst": "Feuerwehrbereitschaft",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "TLF 3000"
        ],
        "quelle": "KatS-StAN NDS 011/5"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Trupp Wassertransport",
        "fachdienst": "Feuerwehrbereitschaft",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "TLF 3000"
        ],
        "quelle": "KatS-StAN NDS 011/6"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Verpflegungsgruppe",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "GW Vpf",
            "MTW Vpf",
            "FKH",
            "Anh Kühl"
        ],
        "quelle": "KatS-StAN NDS 060/1"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Zugtrupp (Fachzug)",
        "fachdienst": "Feuerwehrbereitschaft",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 1"
        ],
        "quelle": "KatS-StAN NDS 011/3"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Zugtrupp GFFF-V",
        "fachdienst": "GFFF-V",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "KdoW GFFF-V"
        ],
        "quelle": "KatS-StAN NDS 012/2"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Zugtrupp Sanitäts- und Betreuungszug (ZTr SBZ)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            2,
            0,
            2
        ],
        "fahrzeuge": [
            "ZTrKW"
        ],
        "quelle": "KatS-StAN NDS 041"
    },
    {
        "gruppe": "Katastrophenschutz Niedersachsen",
        "name": "Zugtrupp Wasserrettung (ZTr WR)",
        "fachdienst": "Führungsdienst",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ZTrKW"
        ],
        "quelle": "KatS-StAN NDS 110/2"
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Ausgangsdokumentation (BHP 50 NRW)",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "ELW 1"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Behandlungsbereich „Kritische Patienten\" (rot/gelb) (BHP 50 NRW)",
        "staerke": [
            4,
            0,
            19
        ],
        "fahrzeuge": [
            "AB-MANV NRW",
            "GW-San",
            "6 KTW",
            "MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Behandlungsbereich „Unkritische Patienten\" (grün) (BHP 50 NRW)",
        "staerke": [
            0,
            1,
            11
        ],
        "fahrzeuge": [
            "2 GW-San"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Eingangssichtung (BHP 50 NRW)",
        "staerke": [
            1,
            0,
            5
        ],
        "fahrzeuge": [
            "MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Führungsstaffel (BHP 50 NRW)",
        "staerke": [
            3,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 2"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Interner Patiententransport (BHP 50 NRW)",
        "staerke": [
            0,
            0,
            16
        ],
        "fahrzeuge": [
            "MTF",
            "Bt-Kombi"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Logistik (Führung) (BHP 50 NRW)",
        "staerke": [
            1,
            0,
            1
        ],
        "fahrzeuge": [
            "Fü-Kombi"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Technische Unterstützung (BHP 50 NRW)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-L2 NRW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Verpflegung (BHP 50 NRW)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "Bt-LKW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Teileinheit Betreuung (TE Bt) (Einsatzeinheit NRW)",
        "staerke": [
            0,
            4,
            11
        ],
        "fahrzeuge": [
            "GW-Bt",
            "Bt-Kombi",
            "Bt-LKW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Teileinheit Führung (TE Fü) (Einsatzeinheit NRW)",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "KdoW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Teileinheit Sanität (TE San) (Einsatzeinheit NRW)",
        "staerke": [
            0,
            1,
            9
        ],
        "fahrzeuge": [
            "GW-San",
            "2 KTW-B"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Nordrhein-Westfalen",
        "name": "Teileinheit Unterstützung (TE Ust) (Einsatzeinheit NRW)",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "VOST - Virtual Operations Support Team (BM-01)",
        "staerke": [
            1,
            0,
            5
        ],
        "fahrzeuge": [
            "MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Bevölkerungsinformation und Medienarbeit - PuMA (BM-02)",
        "staerke": [
            4,
            0,
            2
        ],
        "fahrzeuge": [
            "MTF",
            "MZF 1"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Brandbekämpfung – schlauchgebunden (BS-01)",
        "staerke": [
            1,
            2,
            17
        ],
        "fahrzeuge": [
            "KdoW",
            "2 LF 20 KatS"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Brandbekämpfung – Wassertransport im Einsatzraum (BS-02)",
        "staerke": [
            1,
            3,
            6
        ],
        "fahrzeuge": [
            "KdoW",
            "TLF 4000",
            "2 TLF 3000"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Brandbekämpfung – Wassertransport zum Einsatzraum (B-Schlauch) (BS-03)",
        "staerke": [
            1,
            2,
            17
        ],
        "fahrzeuge": [
            "MTF-Fü",
            "LF 20 KatS",
            "SW KatS",
            "MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Brandbekämpfung – Wassertransport zum Einsatzraum (F-Schlauch) (BS-04)",
        "staerke": [
            1,
            2,
            16
        ],
        "fahrzeuge": [
            "KdoW",
            "WLF mit AB HFS",
            "LF 20 KatS",
            "GW-L 2"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Betreuung – Soziale Betreuung (BT-01)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "EGF/MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Betreuung - Unterkunft (BT-02)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-Betreuung",
            "EGF/MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Betreuung – Betreuungsplatz 500 (BT-03)",
        "staerke": [
            3,
            0,
            4
        ],
        "fahrzeuge": [
            "KdoW",
            "ELW 1",
            "LKW zGM 18 t",
            "Mitnahmestapler"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "CBRN-Schutz – Retten und Eindämmen (CBRN-01)",
        "staerke": [
            2,
            4,
            16
        ],
        "fahrzeuge": [
            "ELW 1",
            "GW-G",
            "GW-Mess",
            "MZF-Dekon",
            "MLF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "CBRN-Schutz – Messen (CBRN-02)",
        "staerke": [
            2,
            5,
            12
        ],
        "fahrzeuge": [
            "ELW 1",
            "4 CBRN-ErkKW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "CBRN-Schutz – radioaktiver Kontaminationsnachweis (CBRN-03)",
        "staerke": [
            2,
            3,
            20
        ],
        "fahrzeuge": [
            "ELW 1",
            "2 MZF-Dekon",
            "LF 20 KatS"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Landesanalysesystem (CBRN-04)",
        "staerke": [
            1,
            1,
            4
        ],
        "fahrzeuge": [
            "ELW 1",
            "GW-Mess",
            "CBRN-ErkKW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Führung-Staffel (FÜ-01)",
        "staerke": [
            3,
            0,
            3
        ],
        "fahrzeuge": [
            "ELW 1",
            "KdoW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Interdisziplinäre Führungsgruppe (FÜ-02)",
        "staerke": [
            5,
            0,
            4
        ],
        "fahrzeuge": [
            "KdoW",
            "ELW 2",
            "MZF 1",
            "MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Interdisziplinärer Führungsstab (FÜ-03)",
        "staerke": [
            13,
            0,
            10
        ],
        "fahrzeuge": [
            "KdoW",
            "ELW 2",
            "MZF 1",
            "2 MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Führungsunterstützung gesundheitlicher Bevölkerungsschutz (FÜ-04)",
        "staerke": [
            3,
            0,
            3
        ],
        "fahrzeuge": [
            "ELW 1",
            "KdoW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Führung - Gesundheitlicher Bevölkerungsschutz (FÜ-05)",
        "staerke": [
            14,
            0,
            10
        ],
        "fahrzeuge": [
            "ELW 2",
            "MZF 1",
            "5 KdoW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Führung – Bildgebende Fernerkundung (FÜ-06)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Logistik – Treibstoffversorgung (LOG-02)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "2 GW-L 1"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Logistik - Transport von Stückgut (LOG-03)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "GW-L 2"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Logistik - Transport von Schüttgut (LOG-04)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "2 WLF mit Mulde"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Logistik - Personentransport (LOG-05)",
        "staerke": [
            0,
            1,
            7
        ],
        "fahrzeuge": [
            "KdoW",
            "7 MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Psychosoziale Notfallversorgung (PSNV-01)",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "MTF/EGF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Rettung aus unwegsamem Gelände - SRHT (RG-01)",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "GW-HR Höhenrettung"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Rettung aus unwegsamem Gelände – SRHT Windenrettung (RG-02)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-HR Höhenrettung"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Rettung aus unwegsamem Gelände - RHOT (RG-03)",
        "staerke": [
            0,
            1,
            6
        ],
        "fahrzeuge": [
            "Fahrzeug für biologische Ortung",
            "Fahrzeug für technische Ortung"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Sanitätsdienst - Behandlung (SAN-01)",
        "staerke": [
            0,
            1,
            11
        ],
        "fahrzeuge": [
            "GW-Sanität",
            "2 EGF/MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Sanitätsdienst - Transport (SAN-02)",
        "staerke": [
            1,
            1,
            7
        ],
        "fahrzeuge": [
            "KdoW",
            "RTW",
            "2 KTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Sanitätsdienst – Behandlungsplatz 50 (SAN-03)",
        "staerke": [
            3,
            0,
            6
        ],
        "fahrzeuge": [
            "KdoW",
            "ELW 1",
            "2 GW BHP"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Technische Hilfe - Rettung (TH-01)",
        "staerke": [
            2,
            3,
            17
        ],
        "fahrzeuge": [
            "MTF-Fü",
            "RW",
            "GW-L 2",
            "HLF 10"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Technische Hilfe - Sandsack (TH-02)",
        "staerke": [
            2,
            1,
            18
        ],
        "fahrzeuge": [
            "MTF-Fü",
            "WLF mit AB-Sandsack (Land)",
            "MLF",
            "MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Technische Hilfe - Pumpen/Beleuchtung (TH-03)",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "WLF mit AB-Starkregen (Land)"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Verpflegung-Mahlzeiten (V-01)",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "GW-Verpflegung",
            "FKH",
            "EGF/MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Verpflegung-Getränke (V-02)",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "GW-Verpflegung",
            "FKH",
            "EGF/MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Wasserrettung - Fließgewässer (WR-01)",
        "staerke": [
            2,
            2,
            18
        ],
        "fahrzeuge": [
            "MTF-Fü",
            "GW-WR Boot",
            "MZB",
            "MTF/EGF",
            "RTB 2",
            "GW-WR SR"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Rheinland-Pfalz",
        "name": "Wasserrettung - Tauchen (WR-02)",
        "staerke": [
            0,
            2,
            6
        ],
        "fahrzeuge": [
            "GW-WR Tauchen",
            "MTF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Betreuungsgruppe (Betreuungsgruppe)",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            2,
            10
        ],
        "fahrzeuge": [
            "2 MTW-Z"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Betreuungsstaffel (Betreuungsstaffel)",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTW-Z"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Behandlungsplatz 10 — Basismodul (BHP 10 DRK SAL)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            2,
            4,
            12
        ],
        "fahrzeuge": [
            "GW-San",
            "MTW-Z"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Behandlungsplatz 25 (BHP 25 DRK SAL)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            6,
            6,
            25
        ],
        "fahrzeuge": [
            "RTW",
            "4 KTW",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Sanitätsstaffel (Unfallhilfsstelle UHS) (BHP 5 DRK SAL)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-San"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Betreuungsplatz 200 (BTP 200 – SAL)",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            1,
            4,
            17
        ],
        "fahrzeuge": [
            "GW-Betr",
            "2 MTW-Z",
            "LKW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Betreuungsplatz 500 (BTP 500 – SAL)",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            1,
            12,
            50
        ],
        "fahrzeuge": [
            "KdoW",
            "2 GW-Betr",
            "4 MTW-Z",
            "2 LKW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Betreuer vor Ort (BvO)",
        "fachdienst": "Betreuungsdienst",
        "staerke": [
            0,
            0,
            1
        ],
        "fahrzeuge": []
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "DRK-Einsatzeinheit (Sanität + Betreuung) (DRK-Einsatzeinheit)",
        "fachdienst": "Sanitäts- und Betreuungsdienst",
        "staerke": [
            1,
            6,
            23
        ],
        "fahrzeuge": [
            "KdoW",
            "GW-San",
            "2 MTW-Z",
            "GW-Verpfl",
            "MTW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Patiententransport-Gruppe (PT-G 5 DRK SAL)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            1,
            1,
            10
        ],
        "fahrzeuge": [
            "RTW",
            "4 KTW",
            "KdoW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Patiententransport-Gruppe Arzt (PT-GA 5 DRK SAL)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            2,
            2,
            10
        ],
        "fahrzeuge": [
            "RTW",
            "4 KTW",
            "KdoW",
            "NEF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Patiententransport-Zug (PT-Z 10 DRK SAL)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            1,
            4,
            17
        ],
        "fahrzeuge": [
            "4 RTW",
            "6 KTW",
            "KdoW"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Saarland",
        "name": "Patiententransport-Zug Arzt (PT-ZA 10 DRK SAL)",
        "fachdienst": "Sanitätsdienst",
        "staerke": [
            3,
            6,
            17
        ],
        "fahrzeuge": [
            "4 RTW",
            "6 KTW",
            "KdoW",
            "2 NEF"
        ]
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Behandlungszug 1 MTF",
        "fachdienst": "Medizinische Task Force",
        "staerke": [
            4,
            3,
            22
        ],
        "fahrzeuge": [
            "MTW",
            "GW-Beh",
            "3 GW-San"
        ],
        "quelle": "SächsKatSVO Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Behandlungszug 2 MTF",
        "fachdienst": "Medizinische Task Force",
        "staerke": [
            4,
            3,
            26
        ],
        "fahrzeuge": [
            "MTW",
            "4 GW-San"
        ],
        "quelle": "SächsKatSVO Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Bergrettungsgruppe",
        "fachdienst": "Bergrettung",
        "staerke": [
            0,
            1,
            7
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "SächsKatSVO Anlage 5"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Betreuungsgruppe Einsatzzug",
        "fachdienst": "Sanitätswesen und Betreuung",
        "staerke": [
            0,
            1,
            10
        ],
        "fahrzeuge": [
            "MTW",
            "GW-Bt"
        ],
        "quelle": "SächsKatSVO Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Dekontaminationsstaffel",
        "fachdienst": "ABC-Gefahrenabwehr",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "Dekon-LKW P"
        ],
        "quelle": "SächsKatSVO Anlage 1"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Führungsgruppe Brandschutz",
        "fachdienst": "Führung",
        "staerke": [
            3,
            0,
            1
        ],
        "fahrzeuge": [
            "MZF/ELW 1"
        ],
        "quelle": "SächsKatSVO Anlage 7"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Führungsgruppe Sanitätswesen und Betreuung",
        "fachdienst": "Führung",
        "staerke": [
            3,
            0,
            1
        ],
        "fahrzeuge": [
            "MZF/ELW 1"
        ],
        "quelle": "SächsKatSVO Anlage 8"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Führungsstaffel MTF",
        "fachdienst": "Medizinische Task Force",
        "staerke": [
            3,
            2,
            1
        ],
        "fahrzeuge": [
            "KdoW"
        ],
        "quelle": "SächsKatSVO Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Führungstrupp ABC-Erkundungszug",
        "fachdienst": "ABC-Gefahrenabwehr",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "Messleitfahrzeug"
        ],
        "quelle": "SächsKatSVO Anlage 1"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Führungstrupp Einsatzzug",
        "fachdienst": "Sanitätswesen und Betreuung",
        "staerke": [
            1,
            1,
            1
        ],
        "fahrzeuge": [
            "MZF/ELW 1"
        ],
        "quelle": "SächsKatSVO Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Führungstrupp Gefahrgutzug",
        "fachdienst": "ABC-Gefahrenabwehr",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "MZF/ELW 1"
        ],
        "quelle": "SächsKatSVO Anlage 1"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Führungstrupp Löschzug Retten",
        "fachdienst": "Brandschutz",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "MZF/ELW 1"
        ],
        "quelle": "SächsKatSVO Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Führungstrupp Löschzug Waldbrand",
        "fachdienst": "Brandschutz",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "KdoW"
        ],
        "quelle": "SächsKatSVO Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Führungstrupp Löschzug Wasserversorgung",
        "fachdienst": "Brandschutz",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "MZF/ELW 1"
        ],
        "quelle": "SächsKatSVO Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Funktrupp",
        "fachdienst": "Führung",
        "staerke": [
            0,
            1,
            1
        ],
        "fahrzeuge": [
            "ELW 2"
        ],
        "quelle": "SächsKatSVO Anlage 9"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Gerätetrupp Gefahrgut",
        "fachdienst": "ABC-Gefahrenabwehr",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "GW-G"
        ],
        "quelle": "SächsKatSVO Anlage 1"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Löschgruppe Gefahrgutzug",
        "fachdienst": "ABC-Gefahrenabwehr",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "LF 10/6"
        ],
        "quelle": "SächsKatSVO Anlage 1"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Löschgruppe Löschzug Retten",
        "fachdienst": "Brandschutz",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "LF 10/6"
        ],
        "quelle": "SächsKatSVO Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Löschgruppe Löschzug Wasserversorgung",
        "fachdienst": "Brandschutz",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "LF 20 KatS"
        ],
        "quelle": "SächsKatSVO Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Löschtrupp Waldbrand",
        "fachdienst": "Brandschutz",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "TLF 20/40"
        ],
        "quelle": "SächsKatSVO Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Logistik- und Transportzug MTF",
        "fachdienst": "Medizinische Task Force",
        "staerke": [
            1,
            0,
            17
        ],
        "fahrzeuge": [
            "LKW-Log Bt",
            "GW-V",
            "FKH",
            "Kühlanhänger",
            "6 KTW Typ B"
        ],
        "quelle": "SächsKatSVO Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Mess- und Erkundungstrupp",
        "fachdienst": "ABC-Gefahrenabwehr",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "ABCErkKW"
        ],
        "quelle": "SächsKatSVO Anlage 1"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Rettungshundestaffel",
        "fachdienst": "Rettungshunde",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "SächsKatSVO Anlage 6"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Rüsttrupp",
        "fachdienst": "Brandschutz",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "RW"
        ],
        "quelle": "SächsKatSVO Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Sanitätsgruppe Einsatzzug",
        "fachdienst": "Sanitätswesen und Betreuung",
        "staerke": [
            1,
            1,
            7
        ],
        "fahrzeuge": [
            "GW-San",
            "MTW"
        ],
        "quelle": "SächsKatSVO Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Sanitätsstaffel SEG",
        "fachdienst": "Schnell-Einsatz-Gruppe",
        "staerke": [
            1,
            1,
            4
        ],
        "fahrzeuge": [
            "GW-San"
        ],
        "quelle": "SächsKatSVO Anlage 10"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Sanitätstransportstaffel SEG",
        "fachdienst": "Schnell-Einsatz-Gruppe",
        "staerke": [
            0,
            0,
            6
        ],
        "fahrzeuge": [
            "3 KTW Typ B"
        ],
        "quelle": "SächsKatSVO Anlage 10"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Schlauchtrupp",
        "fachdienst": "Brandschutz",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "SW-KatS",
            "Schlauchanhänger"
        ],
        "quelle": "SächsKatSVO Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Taucheinsatztrupp",
        "fachdienst": "Wasserrettung",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "Tauch-GKW",
            "Motor-Rettungsboot"
        ],
        "quelle": "SächsKatSVO Anlage 4"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Transportstaffel Einsatzzug",
        "fachdienst": "Sanitätswesen und Betreuung",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "3 KTW Typ B"
        ],
        "quelle": "SächsKatSVO Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Verpflegungstrupp Einsatzzug",
        "fachdienst": "Sanitätswesen und Betreuung",
        "staerke": [
            0,
            0,
            3
        ],
        "fahrzeuge": [
            "GW-V",
            "FKH",
            "Kühlanhänger"
        ],
        "quelle": "SächsKatSVO Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Wasserrettungstrupp",
        "fachdienst": "Wasserrettung",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "MTW",
            "Motor-Rettungsboot"
        ],
        "quelle": "SächsKatSVO Anlage 4"
    },
    {
        "gruppe": "Katastrophenschutz Sachsen",
        "name": "Zug Dekontamination Verletzter MTF",
        "fachdienst": "Medizinische Task Force",
        "staerke": [
            1,
            3,
            20
        ],
        "fahrzeuge": [
            "MTW+",
            "Dekon-LKW P+",
            "LF-KatS"
        ],
        "quelle": "SächsKatSVO Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "1. Wassertransporttrupp",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "TLF 3000"
        ],
        "quelle": "Anlage 11"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "2. Wassertransporttrupp",
        "staerke": [
            0,
            0,
            3
        ],
        "fahrzeuge": [
            "TLF 4000"
        ],
        "quelle": "Anlage 11"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Bergrettungsgruppe",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "GW-Bergrettung",
            "KLGF",
            "KTW-Bergrettung"
        ],
        "quelle": "Anlage 8"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Betreuungsgruppe",
        "staerke": [
            0,
            1,
            9
        ],
        "fahrzeuge": [
            "GW-Bt",
            "MTW"
        ],
        "quelle": "Anlage 4"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Betreuungstrupp Psychosoziale Notfallversorgung",
        "staerke": [
            0,
            1,
            1
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 4"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Dekontaminationsgruppe Erstversorgung",
        "staerke": [
            1,
            1,
            7
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 12"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Dekontaminationsstaffel Einsatzkräfte",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-Dekon"
        ],
        "quelle": "Anlage 5"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Dekontaminationsstaffel Erstversorgung",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-Dekon EV"
        ],
        "quelle": "Anlage 12"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Dekontaminationsstaffel Personen",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-Dekon P"
        ],
        "quelle": "Anlage 5"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Einheit Ortungstechnik",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "GW-Ortung"
        ],
        "quelle": "Anlage 16"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Einheit Rettungshunde",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "Rettungshundefahrzeug"
        ],
        "quelle": "Anlage 16"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Erkundungsgruppe Gefahrgutzug",
        "staerke": [
            0,
            1,
            7
        ],
        "fahrzeuge": [
            "GW-Mess",
            "CBRN-ErkKW"
        ],
        "quelle": "Anlage 5"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Bergrettungszug",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "KdoW",
            "KLGF"
        ],
        "quelle": "Anlage 8"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Betreuungszug",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 1"
        ],
        "quelle": "Anlage 4"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Einsatzzug Retten",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 1"
        ],
        "quelle": "Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Einsatzzug Wasser",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 1"
        ],
        "quelle": "Anlage 6"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Führungsgruppe",
        "staerke": [
            4,
            0,
            2
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 14"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Führungsstab",
        "staerke": [
            1,
            0,
            3
        ],
        "fahrzeuge": [
            "KdoW"
        ],
        "quelle": "Anlage 17"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Gefahrgutzug",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 1"
        ],
        "quelle": "Anlage 5"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Logistikzug",
        "staerke": [
            1,
            0,
            1
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 7"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Rettungshunde/Ortungstechnik",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "KdoW"
        ],
        "quelle": "Anlage 16"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Sanitätszug",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 1"
        ],
        "quelle": "Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit",
        "staerke": [
            2,
            0,
            2
        ],
        "fahrzeuge": [],
        "quelle": "Anlage 1"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungseinheit Wasserrettungszug",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "KdoW"
        ],
        "quelle": "Anlage 9"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungsstaffel Führungsstab",
        "staerke": [
            4,
            0,
            2
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 17"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungsunterstützungstrupp Führungsgruppe",
        "staerke": [
            1,
            0,
            2
        ],
        "fahrzeuge": [
            "ELW 2"
        ],
        "quelle": "Anlage 14"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungsunterstützungstrupp Führungsstab",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 2"
        ],
        "quelle": "Anlage 17"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungsunterstützungstrupp",
        "staerke": [
            2,
            0,
            1
        ],
        "fahrzeuge": [],
        "quelle": "Anlage 1"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Führungsunterstützungstrupp Medizinische Rettung",
        "staerke": [
            2,
            0,
            1
        ],
        "fahrzeuge": [
            "FüKW MTF"
        ],
        "quelle": "Anlage 15"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Gefahrenabwehrstaffel",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-G",
            "GW-A/S"
        ],
        "quelle": "Anlage 5"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Gruppe Einsatzzug Retten",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "LF 20 KatS"
        ],
        "quelle": "Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Gruppe Einsatzzug Wasser",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "LF 20 KatS"
        ],
        "quelle": "Anlage 6"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Logistikstaffel",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-Log 2"
        ],
        "quelle": "Anlage 7"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Logistiktrupp",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "WLF"
        ],
        "quelle": "Anlage 7"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Messleitung",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "CBRN MLK"
        ],
        "quelle": "Anlage 13"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Sanitätsgruppe",
        "staerke": [
            3,
            1,
            7
        ],
        "fahrzeuge": [
            "GW-San",
            "MTW"
        ],
        "quelle": "Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Sanitätsstaffel Behandlungsplatz",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 10"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Staffel Einsatzzug Retten",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "RW",
            "MTW"
        ],
        "quelle": "Anlage 2"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Staffel Einsatzzug Wasser",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "SW-KatS",
            "MTW"
        ],
        "quelle": "Anlage 6"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Taucherstaffel",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-Tauch",
            "Rettungsboot"
        ],
        "quelle": "Anlage 9"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Techniktrupp Behandlungsplatz",
        "staerke": [
            0,
            0,
            3
        ],
        "fahrzeuge": [
            "GW-BHP"
        ],
        "quelle": "Anlage 10"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Transporttrupp Sanitätszug",
        "staerke": [
            0,
            1,
            1
        ],
        "fahrzeuge": [
            "KTW"
        ],
        "quelle": "Anlage 3"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Unterkunftsstaffel",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "MTW"
        ],
        "quelle": "Anlage 4"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Verpflegungsstaffel",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-V",
            "FKH"
        ],
        "quelle": "Anlage 4"
    },
    {
        "gruppe": "Katastrophenschutz Thüringen",
        "name": "Wasserrettungsstaffel",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-W",
            "Rettungsboot"
        ],
        "quelle": "Anlage 9"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Grundausstattungsfeuerwehr",
        "staerke": [
            2,
            8,
            10
        ],
        "fahrzeuge": [
            "TSF"
        ],
        "quelle": "Nds. FwVO § 1 Abs. 1 Nr. 1, § 3 Abs. 1 Nr. 1 und Abs. 2, § 4 Abs. 2"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Gruppe",
        "staerke": [
            1,
            3,
            5
        ],
        "fahrzeuge": [
            "LF 10"
        ],
        "quelle": "Nds. FwVO § 2 Abs. 2 Satz 1 Nr. 3, § 4 Abs. 3 Satz 1 Nr. 1"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Schwerpunktfeuerwehr (Zug, Variante 1)",
        "staerke": [
            4,
            18,
            24
        ],
        "fahrzeuge": [
            "ELW 1",
            "2 LF 20"
        ],
        "quelle": "Nds. FwVO § 1 Abs. 1 Nr. 3, § 3 Abs. 1 Nr. 3 und Abs. 2, § 4 Abs. 4 Satz 1 Nr. 1"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Schwerpunktfeuerwehr (Zug, Variante 2)",
        "staerke": [
            4,
            18,
            24
        ],
        "fahrzeuge": [
            "ELW 1",
            "LF 20",
            "GW-L2",
            "RW"
        ],
        "quelle": "Nds. FwVO § 1 Abs. 1 Nr. 3, § 3 Abs. 1 Nr. 3 und Abs. 2, § 4 Abs. 4 Satz 1 Nr. 2"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Schwerpunktfeuerwehr (Zug, Variante 3)",
        "staerke": [
            4,
            16,
            26
        ],
        "fahrzeuge": [
            "ELW 1",
            "LF 20",
            "TLF 4000",
            "DLK 23",
            "WLF",
            "AB Rüst"
        ],
        "quelle": "Nds. FwVO § 1 Abs. 1 Nr. 3, § 3 Abs. 1 Nr. 3 und Abs. 2, § 4 Abs. 4 Satz 1 Nr. 3"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Selbständiger Trupp",
        "staerke": [
            1,
            0,
            2
        ],
        "fahrzeuge": [
            "TLF 2000"
        ],
        "quelle": "Nds. FwVO § 2 Abs. 2 Satz 1 Nr. 1, § 4 Abs. 3 Satz 1 Nr. 2 Buchst. a"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Staffel",
        "staerke": [
            1,
            2,
            3
        ],
        "fahrzeuge": [
            "MLF"
        ],
        "quelle": "Nds. FwVO § 2 Abs. 2 Satz 1 Nr. 2, § 4 Abs. 3 Satz 1 Nr. 3"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Stützpunktfeuerwehr (Gruppe und Selbständiger Trupp)",
        "staerke": [
            2,
            10,
            14
        ],
        "fahrzeuge": [
            "LF 10",
            "RW"
        ],
        "quelle": "Nds. FwVO § 1 Abs. 1 Nr. 2, § 3 Abs. 1 Nr. 2 Buchst. a und Abs. 2, § 4 Abs. 3 Satz 1 Nr. 1 und 2 Buchst. c"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Stützpunktfeuerwehr (zwei Staffeln)",
        "staerke": [
            2,
            12,
            12
        ],
        "fahrzeuge": [
            "2 MLF"
        ],
        "quelle": "Nds. FwVO § 1 Abs. 1 Nr. 2, § 3 Abs. 1 Nr. 2 Buchst. b und Abs. 2, § 4 Abs. 3 Satz 1 Nr. 3"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Zug (Variante 1: zwei Gruppen)",
        "staerke": [
            1,
            9,
            12
        ],
        "fahrzeuge": [
            "ELW 1",
            "2 LF 20"
        ],
        "quelle": "Nds. FwVO § 2 Abs. 2 Satz 2, § 4 Abs. 4 Satz 1 Nr. 1"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Zug (Variante 2: Gruppe, Staffel und Selbständiger Trupp)",
        "staerke": [
            1,
            9,
            12
        ],
        "fahrzeuge": [
            "ELW 1",
            "LF 20",
            "StLF 20",
            "DLK 23"
        ],
        "quelle": "Nds. FwVO § 2 Abs. 2 Satz 2 Nr. 2 Buchst. b, § 4 Abs. 4 Satz 1 Nr. 2"
    },
    {
        "gruppe": "Feuerwehr Niedersachsen",
        "name": "Zug (Variante 3: Gruppe und drei Selbständige Trupps)",
        "staerke": [
            1,
            8,
            13
        ],
        "fahrzeuge": [
            "ELW 1",
            "LF 20",
            "TLF 4000",
            "DLK 23",
            "WLF",
            "AB Rüst"
        ],
        "quelle": "Nds. FwVO § 2 Abs. 2 Satz 2 Nr. 2 Buchst. c, § 4 Abs. 4 Satz 1 Nr. 3"
    },
    {
        "gruppe": "ASB",
        "name": "Betreuungskomponente (Einsatzeinheit)",
        "staerke": [
            0,
            3,
            12
        ],
        "fahrzeuge": [
            "2 BT-Kombi",
            "Anh. Betreuung",
            "BtLKW"
        ]
    },
    {
        "gruppe": "ASB",
        "name": "Führungskomponente (Einsatzeinheit)",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "ELW 1"
        ]
    },
    {
        "gruppe": "ASB",
        "name": "Sanitätsgruppe (Einsatzeinheit)",
        "staerke": [
            1,
            3,
            6
        ],
        "fahrzeuge": [
            "GW-San",
            "KTW B (Notfall-KTW)",
            "RTW"
        ]
    },
    {
        "gruppe": "ASB",
        "name": "Technikkomponente (Einsatzeinheit)",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "GW-Technik"
        ]
    },
    {
        "gruppe": "Bund (BBK)",
        "name": "Behandlungsbereitschaft (MTF)",
        "staerke": [
            13,
            19,
            34
        ],
        "fahrzeuge": [
            "MTW Beh 1 (Fü)",
            "MTW Beh 2 (PtO)",
            "GW San (BhS A)",
            "GW San (BhS B)",
            "GW San (BhS C)",
            "GW San (BhS D)",
            "GW San (BhS E)",
            "GW San (BhS F)",
            "GW San (BhS G)",
            "GW Beh"
        ]
    },
    {
        "gruppe": "Bund (BBK)",
        "name": "Dekontaminationszug für Verletzte (MTF)",
        "staerke": [
            3,
            5,
            28
        ],
        "fahrzeuge": [
            "MTW Fü Dekon V",
            "MTW Dekon V",
            "GW Dekon EV",
            "GW Dekon V",
            "GW Dekon P"
        ]
    },
    {
        "gruppe": "Bund (BBK)",
        "name": "Führungsgruppe (MTF)",
        "staerke": [
            5,
            1,
            3
        ],
        "fahrzeuge": [
            "KdoW",
            "FüKW"
        ]
    },
    {
        "gruppe": "Bund (BBK)",
        "name": "Logistikzug (MTF)",
        "staerke": [
            2,
            4,
            9
        ],
        "fahrzeuge": [
            "GW Log Bt",
            "GW Log VV",
            "GW Log VE"
        ]
    },
    {
        "gruppe": "Bund (BBK)",
        "name": "Patiententransportgruppe (MTF)",
        "staerke": [
            0,
            2,
            10
        ],
        "fahrzeuge": [
            "6 KTW B / KTW 4-Tr."
        ]
    },
    {
        "gruppe": "Bundeswehr",
        "name": "Bezirksverbindungskommando (BVK)",
        "staerke": [
            3,
            1,
            0
        ],
        "fahrzeuge": []
    },
    {
        "gruppe": "Bundeswehr",
        "name": "Kreisverbindungskommando (KVK)",
        "staerke": [
            3,
            1,
            0
        ],
        "fahrzeuge": []
    },
    {
        "gruppe": "Bundeswehr",
        "name": "Panzerpionierzug",
        "staerke": [
            1,
            4,
            38
        ],
        "fahrzeuge": [
            "2 Transportpanzer Fuchs",
            "Pionierpanzer Dachs",
            "Brückenlegepanzer Leguan",
            "Radlader"
        ]
    },
    {
        "gruppe": "Bundeswehr",
        "name": "Pioniermaschinenzug",
        "staerke": [
            1,
            9,
            10
        ],
        "fahrzeuge": [
            "2 Bagger (Pioniermaschine)",
            "2 Radlader",
            "Faltfestbrücke (Transportfahrzeug)"
        ]
    },
    {
        "gruppe": "Bundeswehr",
        "name": "SAR-Kommando Holzdorf/Schönewalde",
        "staerke": [
            2,
            1,
            0
        ],
        "fahrzeuge": [
            "SAR-Hubschrauber H145 LUH SAR"
        ]
    },
    {
        "gruppe": "Bundeswehr",
        "name": "SAR-Kommando Niederstetten",
        "staerke": [
            4,
            2,
            0
        ],
        "fahrzeuge": [
            "2 SAR-Hubschrauber H145 LUH SAR"
        ]
    },
    {
        "gruppe": "Bundeswehr",
        "name": "SAR-Kommando Nörvenich",
        "staerke": [
            2,
            1,
            0
        ],
        "fahrzeuge": [
            "SAR-Hubschrauber H145 LUH SAR"
        ]
    },
    {
        "gruppe": "Bundeswehr",
        "name": "Schwimmbrückenzug (M3)",
        "staerke": [
            1,
            8,
            16
        ],
        "fahrzeuge": [
            "8 Amphibisches Brücken- und Übersetzfahrzeug M3"
        ]
    },
    {
        "gruppe": "DLRG",
        "name": "Wasserrettungsverband — Führungstrupp (ELW 1)",
        "staerke": [
            2,
            1,
            1
        ],
        "fahrzeuge": [
            "ELW 1 (Einsatzleitwagen)"
        ]
    },
    {
        "gruppe": "DLRG",
        "name": "Wasserrettungsverband — Verbandsführung (KdoW)",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "KdoW (Kommandowagen)"
        ]
    },
    {
        "gruppe": "DLRG",
        "name": "Wasserrettungszug — Bootsgruppe",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "BGF (Bootsgerätewagen)",
            "HWB-Anhänger (Hochwasserboot)"
        ]
    },
    {
        "gruppe": "DLRG",
        "name": "Wasserrettungszug — Führungstrupp (KdoW)",
        "staerke": [
            1,
            1,
            2
        ],
        "fahrzeuge": [
            "KdoW (Kommandowagen)"
        ]
    },
    {
        "gruppe": "DLRG",
        "name": "Wasserrettungszug — Logistiktrupp",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "GW-L (Gerätewagen Logistik)"
        ]
    },
    {
        "gruppe": "DLRG",
        "name": "Wasserrettungszug — Strömungsrettergruppe",
        "staerke": [
            0,
            1,
            7
        ],
        "fahrzeuge": [
            "SrGrFzg (GA Strömungsrettung)",
            "Raft-Anhänger (Strömungsrettung)"
        ]
    },
    {
        "gruppe": "DLRG",
        "name": "Wasserrettungszug — Tauchgruppe",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "GW-W (Gerätewagen Wasserrettung)"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Behandlung Kat. GELB (BHP 25)",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "MTW"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Behandlung Kat. GRÜN (BHP 25)",
        "staerke": [
            0,
            1,
            4
        ],
        "fahrzeuge": [
            "MTW"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Behandlung Kat. ROT (BHP 25)",
        "staerke": [
            2,
            0,
            6
        ],
        "fahrzeuge": [
            "GW-San"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Betreuungsstaffel (BHP 25)",
        "staerke": [
            0,
            1,
            5
        ],
        "fahrzeuge": [
            "BT-Kombi"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Führungstrupp (BHP 25)",
        "staerke": [
            2,
            1,
            1
        ],
        "fahrzeuge": [
            "KdoW"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Logistiktrupp (BHP 25)",
        "staerke": [
            0,
            1,
            3
        ],
        "fahrzeuge": [
            "GW-Logistik"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Sichtung und Registrierung (BHP 25)",
        "staerke": [
            2,
            1,
            2
        ],
        "fahrzeuge": [
            "MTW"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Schnelleinsatzgruppe Sanität (SEG San)",
        "staerke": [
            1,
            1,
            8
        ],
        "fahrzeuge": [
            "GW-San",
            "MTW"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Betreuungsgruppe (Bereitschaft, BT-Kombi)",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "BT-Kombi"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Betreuungsgruppe (Bereitschaft, MTW)",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "MTW"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Einheitsführung (Bereitschaft)",
        "staerke": [
            1,
            1,
            0
        ],
        "fahrzeuge": [
            "KdoW"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Gruppe Information und Kommunikation (IuK)",
        "staerke": [
            1,
            0,
            2
        ],
        "fahrzeuge": [
            "ELW 1"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Gruppe Technik und Sicherheit",
        "staerke": [
            0,
            1,
            2
        ],
        "fahrzeuge": [
            "GW-Logistik",
            "Anh. NEA 60 kVA"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Rettungsdienst (RTW/KTW)",
        "staerke": [
            0,
            4,
            4
        ],
        "fahrzeuge": [
            "RTW",
            "N-KTW (Allrad)",
            "N-KTW",
            "KTW"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Sanitätsgruppe (Bereitschaft)",
        "staerke": [
            1,
            1,
            4
        ],
        "fahrzeuge": [
            "GW-San"
        ]
    },
    {
        "gruppe": "DRK",
        "name": "Verpflegungsgruppe (Bereitschaft)",
        "staerke": [
            0,
            1,
            8
        ],
        "fahrzeuge": [
            "MTW",
            "Anh. Verpflegung",
            "Anh. Feldküche",
            "Anh. Kühl"
        ]
    }
];
