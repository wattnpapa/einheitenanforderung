// ERZEUGT von scripts/stammdaten.mjs, nicht von Hand ändern.
// Quelle: wattnpapa/bos-vokabulare (b17e579, 2026-11-13), die Stammdaten von erfassungsbogen.app.

/** Ein Einheitstyp des THW nach StAN. */
export interface Einheitstyp {
    readonly code: number;
    /** Kurzform, z. B. „FGr WP (A)“. */
    readonly kurz: string;
    /** Ausgeschrieben, z. B. „Fachgruppe Wasserschaden/Pumpen (A)“. */
    readonly name: string;
    /** Nummer der StAN. */
    readonly stan: string;
    /** Sollstärke Führer / Unterführer / Helfer; fehlt, wo die StAN keine feste Stärke nennt. */
    readonly staerke?: readonly [number, number, number];
    /** Fahrzeuge und Anhänger nach StAN, in Kurzform. */
    readonly fahrzeuge?: readonly string[];
}

export const EINHEITEN: readonly Einheitstyp[] = [
    { code: 1, kurz: "MT", name: "Media Team", stan: "00-06", staerke: [0, 2, 7] },
    { code: 2, kurz: "VOST", name: "Virtual Operations Support Team", stan: "00-07", staerke: [1, 13, 32] },
    { code: 3, kurz: "ZTr TZ", name: "Zugtrupp Technischer Zug", stan: "02-01", staerke: [1, 1, 2], fahrzeuge: ["FüKW"] },
    { code: 4, kurz: "B", name: "Bergungsgruppe", stan: "02-02", staerke: [0, 2, 7], fahrzeuge: ["GKW", "Anh Plane/Spriegel"] },
    { code: 5, kurz: "B (ASH)", name: "Bergungsgruppe (Abstützsystem Holz)", stan: "02-02ASH", staerke: [0, 2, 10], fahrzeuge: ["GKW", "Anh Plane/Spriegel", "Anh ASH"] },
    { code: 6, kurz: "FGr R (A)", name: "Fachgruppe Räumen (A)", stan: "02-04a", staerke: [0, 2, 7], fahrzeuge: ["LKW Kipper", "Bagger", "Anh Tieflader", "Anh DLE"] },
    { code: 7, kurz: "FGr R (B)", name: "Fachgruppe Räumen (B)", stan: "02-04b", staerke: [0, 2, 7], fahrzeuge: ["LKW Kipper", "Radlader", "Anh Tieflader", "Anh DLE"] },
    { code: 8, kurz: "FGr R (C)", name: "Fachgruppe Räumen (C)", stan: "02-04c", staerke: [0, 2, 7], fahrzeuge: ["LKW Kipper", "Teleskoplader", "Anh Tieflader", "Anh DLE"] },
    { code: 9, kurz: "FGr W (A)", name: "Fachgruppe Wassergefahren (A)", stan: "02-05a", staerke: [0, 3, 9], fahrzeuge: ["LKW Lkr gl", "2 MzAB"] },
    { code: 10, kurz: "FGr W (B)", name: "Fachgruppe Wassergefahren (B)", stan: "02-05b", staerke: [0, 3, 9], fahrzeuge: ["LKW Lkr gl", "Anh Plattform"] },
    { code: 11, kurz: "FGr BrB", name: "Fachgruppe Brückenbau", stan: "02-06", staerke: [0, 4, 14], fahrzeuge: ["MzGW", "Mobilkran", "Anh Plattform"] },
    { code: 12, kurz: "FGr O (A)", name: "Fachgruppe Ortung (A)", stan: "02-07a", staerke: [0, 2, 7], fahrzeuge: ["MTW TZ", "Anh FGr O"] },
    { code: 13, kurz: "FGr O (B)", name: "Fachgruppe Ortung (B)", stan: "02-07b", staerke: [0, 2, 7], fahrzeuge: ["MTW TZ", "Anh FGr O"] },
    { code: 14, kurz: "FGr O (C)", name: "Fachgruppe Ortung (C)", stan: "02-07c", staerke: [0, 2, 4], fahrzeuge: ["MTW TZ"] },
    { code: 15, kurz: "FGr Sp", name: "Fachgruppe Sprengen", stan: "02-08", staerke: [0, 2, 4], fahrzeuge: ["MTW FGr", "Anh FGr Sp"] },
    { code: 16, kurz: "FGr N", name: "Fachgruppe Notversorgung und Notinstandsetzung", stan: "02-09", staerke: [0, 2, 7], fahrzeuge: ["MzGW", "Gabelstapler", "Anh Plattform", "Anh NEA mittel"] },
    { code: 17, kurz: "SEEBA", name: "Schnelleinsatzeinheit Bergung Ausland", stan: "02-11" },
    { code: 18, kurz: "FGr SB (A)", name: "Fachgruppe Schwere Bergung (A)", stan: "02-13a", staerke: [0, 3, 9] },
    { code: 19, kurz: "FGr SB (B)", name: "Fachgruppe Schwere Bergung (B)", stan: "02-13b", staerke: [0, 3, 9], fahrzeuge: ["MzGW", "Schreitbagger", "Anh Plattform"] },
    { code: 20, kurz: "Tr ESS", name: "Trupp Einsatzstellensicherung", stan: "02-14", staerke: [0, 1, 3], fahrzeuge: ["MTW TZ"] },
    { code: 21, kurz: "Tr MHP", name: "Trupp Mobiler Hochwasserpegel", stan: "02-15", staerke: [0, 1, 3], fahrzeuge: ["MTW gl"] },
    { code: 22, kurz: "Tr UL", name: "Trupp Unbemannte Luftfahrtsysteme", stan: "02-16", staerke: [0, 1, 3], fahrzeuge: ["MTW TZ"] },
    { code: 23, kurz: "FGr BT", name: "Fachgruppe Bergungstauchen", stan: "02-17", staerke: [0, 2, 7], fahrzeuge: ["MLW IV", "Anhänger"] },
    { code: 24, kurz: "FGr I", name: "Fachgruppe Infrastruktur", stan: "03-01", staerke: [0, 3, 9], fahrzeuge: ["MLW IV", "MTW FGr", "Anh FGr I"] },
    { code: 25, kurz: "FGr E", name: "Fachgruppe Elektroversorgung", stan: "03-02", staerke: [0, 2, 7], fahrzeuge: ["LKW Lbw", "Anh NEA groß", "Anh NEA sehr groß"] },
    { code: 26, kurz: "FGr TW", name: "Fachgruppe Trinkwasserversorgung", stan: "03-03", staerke: [0, 3, 15], fahrzeuge: ["2 LKW Lbw", "Anh TWAA", "Anh BDF"] },
    { code: 27, kurz: "FGr WP (A)", name: "Fachgruppe Wasserschaden/Pumpen (A)", stan: "03-04a", staerke: [0, 3, 9], fahrzeuge: ["LKW Lbw", "MLW IV", "Anh SwPu klein", "Anh Plane/Spriegel"] },
    { code: 28, kurz: "FGr WP (B)", name: "Fachgruppe Wasserschaden/Pumpen (B)", stan: "03-04b", staerke: [0, 3, 9], fahrzeuge: ["LKW Lbw", "MLW IV", "Anh SwPu mittel", "Anh Plane/Spriegel"] },
    { code: 29, kurz: "FGr WP (C)", name: "Fachgruppe Wasserschaden/Pumpen (C)", stan: "03-04c", staerke: [0, 3, 9], fahrzeuge: ["LKW Lbw", "MLW IV", "Anh SwPu groß", "Anh Plane/Spriegel"] },
    { code: 30, kurz: "FGr Öl (A)", name: "Fachgruppe Ölschaden (A)", stan: "03-05a", staerke: [0, 4, 14], fahrzeuge: ["LKW WLF", "LKW Lkr", "Anh Plattform"] },
    { code: 31, kurz: "FGr Öl (B)", name: "Fachgruppe Ölschaden (B)", stan: "03-05b", staerke: [0, 4, 14], fahrzeuge: ["LKW WLF", "LKW Lkr", "Anh Plattform"] },
    { code: 32, kurz: "FGr Öl (C)", name: "Fachgruppe Ölschaden (C)", stan: "03-05c", staerke: [0, 4, 14], fahrzeuge: ["2 LKW WLF", "Anh Plattform"] },
    { code: 33, kurz: "SEEWA", name: "Schnelleinsatzeinheit Wasser Ausland", stan: "03-10" },
    { code: 34, kurz: "ENT", name: "Einsatznachsorgeteam", stan: "06-01", staerke: [0, 3, 11] },
    { code: 35, kurz: "SEElift", name: "Schnelleinsatzeinheit Logistikabwicklung Flughafen", stan: "09-03" },
    { code: 36, kurz: "ZTr FZ Log", name: "Zugtrupp Fachzug Logistik", stan: "09-04", staerke: [1, 1, 2], fahrzeuge: ["FüKW"] },
    { code: 37, kurz: "FGr Log-MW", name: "Fachgruppe Logistik-Materialwirtschaft", stan: "09-05", staerke: [0, 4, 12], fahrzeuge: ["LKW K Lkr", "Cont Werkstatt", "Anh Plattform", "PKW gl", "Anh FGr Log-MW", "MLW IV", "LKW Lkr gl", "Anh 5t Tandem", "Gabelstapler", "LKW WLF", "2 ABK"] },
    { code: 38, kurz: "FGr Log-V", name: "Fachgruppe Logistik-Verpflegung", stan: "09-06", staerke: [0, 3, 9], fahrzeuge: ["LKW Lbw", "MTW FGr", "Anh 12t Koffer", "Anh Kühl"] },
    { code: 39, kurz: "Tr Log-TS", name: "Trupp Logistik-Schwerer Transport", stan: "09-07", staerke: [0, 1, 3], fahrzeuge: ["SZM", "Auflieger Plane/Spriegel", "Auflieger Container"] },
    { code: 40, kurz: "Sys BR500", name: "System Bereitstellungsraum 500", stan: "09-10" },
    { code: 41, kurz: "ZTr FZ FK", name: "Zugtrupp Fachzug Führung/Kommunikation", stan: "10-03", staerke: [1, 1, 2], fahrzeuge: ["FüKW"] },
    { code: 42, kurz: "FGr F", name: "Fachgruppe Führungsunterstützung", stan: "10-04", staerke: [0, 3, 4], fahrzeuge: ["FüKomKW", "Anh FüLa"] },
    { code: 43, kurz: "FGr K (A)", name: "Fachgruppe Kommunikation (A)", stan: "10-05a", staerke: [0, 3, 6], fahrzeuge: ["FmKW", "MTW FGr", "Anh 2t", "Anh K"] },
    { code: 44, kurz: "FGr K (B)", name: "Fachgruppe Kommunikation (B)", stan: "10-05b", staerke: [0, 4, 9], fahrzeuge: ["FmKW", "2 MTW FGr", "Anh 2t", "Anh K", "Fahrzeuge/Anhänger Richtfunk"] },
    { code: 45, kurz: "Stab", name: "Stabspersonal", stan: "10-06", staerke: [6, 0, 0] },
    { code: 46, kurz: "OV-Stab", name: "Ortsverband (Stab)", stan: "00-01", staerke: [2, 1, 7], fahrzeuge: ["MTW OV", "Anh OV"] },
    { code: 47, kurz: "Tr Log-M", name: "Trupp Logistik-Materialerhaltung", stan: "09-05", staerke: [0, 1, 4], fahrzeuge: ["LKW K Lkr", "Cont Werkstatt", "Anh Plattform", "PKW gl", "Anh FGr Log-MW"] },
    { code: 48, kurz: "Tr Log-VG", name: "Trupp Logistik-Verbrauchsgüterversorgung", stan: "09-05", staerke: [0, 1, 5], fahrzeuge: ["MLW IV", "LKW Lkr gl", "Anh 5t Tandem", "Gabelstapler"] },
    { code: 49, kurz: "Tr Log-TL", name: "Trupp Logistik-Tanklogistik", stan: "09-05", staerke: [0, 1, 3], fahrzeuge: ["LKW WLF", "2 ABK"] }
];
