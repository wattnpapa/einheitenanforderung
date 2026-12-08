/// <reference types="vite/client" />
import { jsPDF } from "jspdf";
import "./seite.js";
import {
    ARTEN, PRIORITAETEN, RESSOURCENARTEN, STELLEN_AN, STELLEN_DURCH, UNTERSTELLUNG_BEHOERDE, UNTERSTELLUNG_EINSATZ,
    setzeAnforderung, type AnforderungDaten, type AnforderungLogo, type AnforderungOptionen, type Position
} from "../../src/index.js";
import { datenAusFragment, dekodiere, istPdf, kodiere, LANGER_LINK, leseAusPdf, linkMitDaten, tausender } from "./austausch.js";
import { fuelleOffene, hatInhalt, naechsteAnforderung, pruefe, TEXTFELDER, type Textfeld } from "./felder.js";
import { HERKUENFTE, STUFEN, staerkeText, sucheEinheiten, sucheFaehigkeiten, type KatalogEinheit } from "./katalog.js";
import { leseLogo } from "./logo.js";
import { HERKUNFT, dateiname, erzeugePdf, titel } from "./pdf.js";
import { LANDESVERBAENDE, ORTSVERBAENDE, REGIONALSTELLEN } from "./stammdaten/dienststellen.js";
import { zeigeSeiten } from "./vorschau.js";

declare const __FASSUNG__: string;

// ---- Hilfen ------------------------------------------------------------------

function el<T extends HTMLElement = HTMLElement>(id: string): T {
    const knoten = document.getElementById(id);
    if (!knoten) {
        throw new Error(`Element #${id} fehlt`);
    }
    return knoten as T;
}

function neu<K extends keyof HTMLElementTagNameMap>(marke: K, eigenschaften: Partial<HTMLElementTagNameMap[K]> = {}, ...kinder: (Node | string)[]): HTMLElementTagNameMap[K] {
    const knoten = Object.assign(document.createElement(marke), eigenschaften);
    knoten.append(...kinder);
    return knoten;
}

function speicher(): Storage | null {
    try {
        return globalThis.localStorage ?? null;
    } catch {
        return null;
    }
}

/** Schreibt in den lokalen Speicher und meldet, wenn das nicht geht (voll, Privatmodus). */
function merke(schluessel: string, wert: unknown): void {
    const warnung = el("speicher-warnung");
    try {
        const ablage = speicher();
        if (!ablage) {
            throw new Error("kein Speicher");
        }
        if (wert === undefined) {
            ablage.removeItem(schluessel);
        } else {
            ablage.setItem(schluessel, JSON.stringify(wert));
        }
        warnung.hidden = true;
    } catch {
        warnung.textContent = "Der Browser lässt nichts speichern (Privatmodus oder Speicher voll). Die Eingaben gehen beim Neuladen verloren; PDF herunterladen funktioniert weiter.";
        warnung.hidden = false;
    }
}

function lies<T>(schluessel: string): T | undefined {
    try {
        const text = speicher()?.getItem(schluessel);
        return text ? JSON.parse(text) as T : undefined;
    } catch {
        return undefined;
    }
}

function herunterladen(blob: Blob, name: string): void {
    const url = URL.createObjectURL(blob);
    const link = neu("a", { href: url, download: name });
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function zwei(zahl: number): string {
    return String(zahl).padStart(2, "0");
}

function heute(): string {
    const jetzt = new Date();
    return `${zwei(jetzt.getDate())}.${zwei(jetzt.getMonth() + 1)}.${jetzt.getFullYear()}`;
}

function uhrzeit(): string {
    const jetzt = new Date();
    return `${zwei(jetzt.getHours())}:${zwei(jetzt.getMinutes())}`;
}

function fehlertext(fehler: unknown): string {
    return fehler instanceof Error ? fehler.message : String(fehler);
}

// ---- Kurzmeldung mit Zurücknehmen ---------------------------------------------

let kurzUhr: ReturnType<typeof setTimeout> | undefined;
let kurzRueckgaengig: (() => void) | undefined;

function kurzmeldung(text: string, rueckgaengig?: () => void, dauer = rueckgaengig ? 12_000 : 5_000): void {
    const kasten = el("kurzmeldung");
    el("kurzmeldung-text").textContent = text;
    kurzRueckgaengig = rueckgaengig;
    kasten.classList.toggle("mit-knopf", Boolean(rueckgaengig));
    kasten.hidden = false;
    clearTimeout(kurzUhr);
    kurzUhr = setTimeout(() => {
        kasten.hidden = true;
        kurzRueckgaengig = undefined;
    }, dauer);
}

el("kurzmeldung-rueckgaengig").addEventListener("click", ereignis => {
    ereignis.stopPropagation();
    kurzRueckgaengig?.();
    kurzRueckgaengig = undefined;
    el("kurzmeldung").hidden = true;
});
el("kurzmeldung").addEventListener("click", () => {
    if (!kurzRueckgaengig) {
        el("kurzmeldung").hidden = true;
    }
});
el("kurzmeldung-schliessen").addEventListener("click", ereignis => {
    ereignis.stopPropagation();
    el("kurzmeldung").hidden = true;
    kurzRueckgaengig = undefined;
});

// ---- Einstellungen: Kopf, Logo, Schrift ---------------------------------------

const EINSTELLUNGEN = "anf.einstellungen.v1";
const LOGO = "anf.logo.v1";

interface Einstellungen {
    organisation: string;
    schrift: "auto" | "10";
    rueckmeldung: boolean;
}

const einstellungen: Einstellungen = { organisation: "", schrift: "auto", rueckmeldung: true, ...lies<Partial<Einstellungen>>(EINSTELLUNGEN) };
let logo = lies<AnforderungLogo>(LOGO);

function optionen(): AnforderungOptionen {
    const ergebnis: AnforderungOptionen = { logo, schriftgroesse: einstellungen.schrift === "10" ? 10 : undefined, rueckmeldung: einstellungen.rueckmeldung };
    if (einstellungen.organisation.trim()) {
        ergebnis.organisation = einstellungen.organisation.trim();
    }
    return ergebnis;
}

function zeigeEinstellungen(): void {
    el<HTMLTextAreaElement>("organisation").value = einstellungen.organisation;
    el<HTMLInputElement>("rueckmeldung").checked = einstellungen.rueckmeldung;
    for (const knopf of document.querySelectorAll<HTMLInputElement>('input[name="schrift"]')) {
        knopf.checked = knopf.value === einstellungen.schrift;
    }
    el("logo-stand").textContent = logo
        ? `Eigenes Logo, ${logo.breite} × ${logo.hoehe} Pixel. Es bleibt nur auf diesem Gerät.`
        : "Kein Logo. Ein eigenes Bild (PNG, JPEG, SVG) bleibt nur auf diesem Gerät.";
    el("logo-entfernen").hidden = !logo;
    el("einstellungen-stand").textContent = [
        einstellungen.organisation.trim().replace(/\s*\n\s*/g, " ") || "Technisches Hilfswerk",
        logo ? "mit Logo" : "",
        einstellungen.schrift === "10" ? "immer 10 pt" : "Schrift automatisch",
        einstellungen.rueckmeldung ? "mit Rückmeldeabschnitt" : ""
    ].filter(Boolean).join(" · ");
}

function einstellungenGeaendert(): void {
    merke(EINSTELLUNGEN, einstellungen);
    zeigeEinstellungen();
    vorschauBald();
}

el<HTMLTextAreaElement>("organisation").addEventListener("input", ereignis => {
    einstellungen.organisation = (ereignis.target as HTMLTextAreaElement).value;
    einstellungenGeaendert();
});
el<HTMLInputElement>("rueckmeldung").addEventListener("change", ereignis => {
    einstellungen.rueckmeldung = (ereignis.target as HTMLInputElement).checked;
    einstellungenGeaendert();
});
for (const knopf of document.querySelectorAll<HTMLInputElement>('input[name="schrift"]')) {
    knopf.addEventListener("change", () => {
        einstellungen.schrift = knopf.value === "10" ? "10" : "auto";
        einstellungenGeaendert();
    });
}
function setzeLogo(wert: AnforderungLogo | undefined): void {
    logo = wert;
    merke(LOGO, logo);
    einstellungenGeaendert();
}
el<HTMLInputElement>("logo-datei").addEventListener("change", async ereignis => {
    const eingabe = ereignis.target as HTMLInputElement;
    const datei = eingabe.files?.[0];
    eingabe.value = "";
    if (!datei) {
        return;
    }
    try {
        const vorher = logo;
        setzeLogo(await leseLogo(datei));
        kurzmeldung("Logo übernommen.", () => setzeLogo(vorher));
    } catch (fehler) {
        kurzmeldung(fehlertext(fehler));
    }
});
el("logo-entfernen").addEventListener("click", () => {
    const vorher = logo;
    setzeLogo(undefined);
    kurzmeldung("Logo entfernt.", () => setzeLogo(vorher));
});

// ---- Dienststellen des THW -----------------------------------------------------

interface Stelle {
    art: "OV" | "RSt" | "LV" | "THW-Leitung";
    telefon: string;
    email: string;
}

/** Auswahlname zur Dienststelle, z. B. „Regionalstelle Oldenburg“. */
const STELLEN = new Map<string, Stelle>([
    ...LANDESVERBAENDE.map((lv): [string, Stelle] => [`Landesverband ${lv.name}`, { art: "LV", telefon: lv.telefon, email: lv.email }]),
    ...REGIONALSTELLEN.map((rst): [string, Stelle] => [`Regionalstelle ${rst.name}`, { art: "RSt", telefon: rst.telefon, email: rst.email }]),
    ...ORTSVERBAENDE.map((ov): [string, Stelle] => [`Ortsverband ${ov.name}`, { art: "OV", telefon: ov.telefon, email: ov.email }])
]);

/** Namensfelder mit Auswahl aus den Stammdaten, je mit den Feldern, die die Wahl mitfüllt. */
const STELLENFELDER: Readonly<Partial<Record<Textfeld, { art: Textfeld; telefon: Textfeld; email: Textfeld }>>> = {
    anName: { art: "anArt", telefon: "anTelefon", email: "anEmail" },
    durchName: { art: "durchArt", telefon: "durchTelefon", email: "durchEmail" },
    behoerdenstrukturName: { art: "behoerdenstrukturArt", telefon: "behoerdenstrukturTelefon", email: "behoerdenstrukturEmail" }
};

// ---- Eingabemaske --------------------------------------------------------------

const ENTWURF = "anf.entwurf.v1";
const maske = el<HTMLFormElement>("maske");

type Steuer = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

interface Feld {
    name: Textfeld;
    titel: string;
    art?: "text" | "wahl" | "liste";
    /** Auswahl bei „wahl“, Vorschläge bei „liste“. */
    werte?: readonly string[];
    klasse?: string;
    platzhalter?: string;
    zeilen?: number;
    mehrzeilig?: boolean;
}

interface Karte {
    titel: string;
    hinweis?: string;
    zeilen: readonly (readonly (Feld | { knopf: string; id: string; beschreibung: string })[])[];
    /** Zusätzlicher Inhalt nach den Zeilen. */
    danach?: (karte: HTMLElement) => void;
}

const TELEFON: Pick<Feld, "klasse"> = { klasse: "mittel" };

const KARTEN: readonly Karte[] = [
    {
        titel: "Kopf",
        hinweis: "Jede Anforderung bekommt eine eigene Nummer. Sie geht in den Einsatzauftrag über, auch wenn die Anforderung aufgeteilt wird.",
        zeilen: [
            [
                { name: "nummer", titel: "Anf.-Nr.", klasse: "mittel", platzhalter: "z. B. BR-162" },
                { name: "art", titel: "Art", art: "wahl", werte: ARTEN, klasse: "mittel" },
                { name: "prioritaet", titel: "Priorität", art: "liste", werte: PRIORITAETEN, klasse: "mittel" }
            ],
            [{ name: "thema", titel: "Thema", platzhalter: "z. B. Pumparbeiten Schöpfwerk" }],
            [
                { name: "status", titel: "Status", klasse: "mittel" },
                { name: "datum", titel: "Datum", klasse: "schmal" },
                { name: "uhrzeit", titel: "Uhrzeit", klasse: "schmal" },
                { knopf: "Jetzt", id: "jetzt-kopf", beschreibung: "Datum und Uhrzeit der Anforderung jetzt eintragen" }
            ]
        ],
        danach: karte => {
            karte.append(
                neu("label", { className: "inline uebung-wahl" }, neu("input", { type: "checkbox", name: "uebung" }), " Dies ist eine Übung"),
                neu("p", { className: "hinweis", textContent: "Jede Seite trägt dann quer das Wasserzeichen „ÜBUNG“, in Vorschau und PDF." })
            );
        }
    },
    {
        titel: "Anforderung an",
        hinweis: "Ortsverband, Regionalstelle oder Landesverband lassen sich aus der Liste wählen; Art, Telefon und E-Mail kommen dann aus den Stammdaten. Jede andere Stelle frei eintragen.",
        zeilen: [
            [{ name: "anArt", titel: "Art der Stelle", art: "wahl", werte: STELLEN_AN, klasse: "mittel" }, { name: "anName", titel: "Name der Dienststelle", art: "liste" }],
            [{ name: "anEmpfaenger", titel: "Empfänger (Funktion)", platzhalter: "z. B. Sachgebiet 3" }],
            [{ name: "anTelefon", titel: "Telefon", ...TELEFON }, { name: "anEmail", titel: "E-Mail" }]
        ]
    },
    {
        titel: "Anforderung durch",
        zeilen: [
            [{ name: "durchArt", titel: "Art der Stelle", art: "wahl", werte: STELLEN_DURCH, klasse: "mittel" }, { name: "durchName", titel: "Name der Dienststelle", art: "liste" }],
            [
                { name: "durchBearbeiter", titel: "Bearbeiter" },
                { name: "durchFunktion", titel: "Funktion (S-Funktion)", platzhalter: "z. B. Sachgebiet 1" },
                { name: "durchKuerzel", titel: "Kürzel", klasse: "schmal" }
            ],
            [{ name: "durchTelefon", titel: "Telefon", ...TELEFON }, { name: "durchEmail", titel: "E-Mail" }]
        ]
    },
    {
        titel: "Bedarfsträger / Anforderer",
        hinweis: "Wer die Kräfte braucht, auch wenn es eine externe Stelle ist.",
        zeilen: [
            [{ name: "bedarfstraeger", titel: "Bedarfsträger" }],
            [{ name: "bedarfSachbearbeiter", titel: "Sachbearbeiter" }],
            [{ name: "bedarfTelefon", titel: "Telefon", ...TELEFON }, { name: "bedarfEmail", titel: "E-Mail" }]
        ]
    },
    { titel: "Lage", zeilen: [[{ name: "lage", titel: "Lage", mehrzeilig: true, zeilen: 3 }]] },
    {
        titel: "Auftrag / Einsatzoptionen",
        hinweis: "Ein Auftrag, keine Verfügbarkeitsabfrage. So formulieren, dass er unterwegs nicht abgeändert werden muss.",
        zeilen: [[{ name: "auftrag", titel: "Auftrag", mehrzeilig: true, zeilen: 3 }]]
    },
    {
        titel: "Bedarf und erforderliche Einheiten",
        hinweis: "Nach StAN oder nach Fähigkeiten anfordern. Bezeichnungen ausschreiben, nötige Sonderausstattung klar nennen.",
        zeilen: [
            [{ name: "faehigkeiten", titel: "Bedarf / Fähigkeiten", mehrzeilig: true, zeilen: 2 }],
            [{ name: "ressourcenart", titel: "Ressource", art: "wahl", werte: RESSOURCENARTEN, klasse: "mittel" }]
        ],
        danach: bauePositionen
    },
    {
        titel: "Einsatzort und Zeiten",
        hinweis: "Zeitpunkte statt „ab sofort“. Bearbeitung, Alarmierung, Anmarsch und Ruhezeiten einrechnen.",
        zeilen: [
            [{ name: "einsatzort", titel: "Einsatzort / Einsatzraum", mehrzeilig: true }],
            [
                { name: "einsatzbeginnDatum", titel: "Einsatzbeginn am Einsatzort, Datum", platzhalter: "TT.MM.JJJJ" },
                { name: "einsatzbeginnUhrzeit", titel: "Uhrzeit", klasse: "schmal", platzhalter: "HH:MM" }
            ],
            [{ name: "eintreffenAb", titel: "Eintreffen frühestens" }, { name: "eintreffenBis", titel: "Eintreffen spätestens" }],
            [{ name: "einsatzdauer", titel: "Voraussichtliche Einsatzdauer", platzhalter: "z. B. 6 Tage zzgl. An- und Abmarsch" }]
        ]
    },
    {
        titel: "Auflagen / Abhängigkeiten",
        zeilen: [
            [{ name: "auflagen", titel: "Auflagen, fachlich und zeitlich", mehrzeilig: true, zeilen: 2 }],
            [{ name: "namentlich", titel: "Namentliche Anforderung", mehrzeilig: true }],
            [{ name: "verbleib", titel: "Verbleib der Ausstattung", mehrzeilig: true }]
        ]
    },
    {
        titel: "Logistik",
        hinweis: "Nur Besonderheiten: Unterbringung, Verpflegung, Betriebsstoffe.",
        zeilen: [[{ name: "logistik", titel: "Logistik", mehrzeilig: true, zeilen: 2 }]]
    },
    {
        titel: "Unterstellung",
        hinweis: "Die vorgesetzte Stelle in der Einsatzstruktur und in der Behördenstruktur.",
        zeilen: [
            [
                { name: "einsatzstrukturArt", titel: "Einsatzstruktur", art: "wahl", werte: UNTERSTELLUNG_EINSATZ, klasse: "mittel" },
                { name: "einsatzstrukturName", titel: "Bezeichnung" }
            ],
            [{ name: "einsatzstrukturTelefon", titel: "Telefon", ...TELEFON }, { name: "einsatzstrukturEmail", titel: "E-Mail" }],
            [
                { name: "behoerdenstrukturArt", titel: "Behördenstruktur", art: "wahl", werte: UNTERSTELLUNG_BEHOERDE, klasse: "mittel" },
                { name: "behoerdenstrukturName", titel: "Name der Dienststelle", art: "liste" }
            ],
            [{ name: "behoerdenstrukturTelefon", titel: "Telefon", ...TELEFON }, { name: "behoerdenstrukturEmail", titel: "E-Mail" }]
        ]
    },
    {
        titel: "Führung und Verbindung",
        hinweis: "Anfahrt, Kontaktdaten, Funk.",
        zeilen: [[{ name: "fuehrung", titel: "Führung und Verbindung", mehrzeilig: true, zeilen: 2 }]]
    },
    {
        titel: "Meldung am Einsatzort",
        hinweis: "Wo bis wann melden.",
        zeilen: [
            [
                { name: "meldungBisDatum", titel: "Meldung bis, Datum", platzhalter: "TT.MM.JJJJ" },
                { name: "meldungBisUhrzeit", titel: "Uhrzeit", klasse: "schmal", platzhalter: "HH:MM" }
            ],
            [{ name: "meldungBei", titel: "Meldung bei" }, { name: "meldungAnsprechpartner", titel: "Ansprechpartner" }],
            [{ name: "meldungAdresse", titel: "Adresse" }],
            [{ name: "meldungTelefon", titel: "Telefon", ...TELEFON }, { name: "meldungEmail", titel: "E-Mail" }]
        ]
    },
    {
        titel: "Rückmeldung",
        hinweis: "Bis wann und an wen die abgebende Stelle zurückmeldet, welche Einheit kommt und wann sie voraussichtlich eintrifft.",
        zeilen: [[{ name: "rueckmeldungBis", titel: "Rückmeldung bis" }, { name: "rueckmeldungAn", titel: "Rückmeldung an" }]]
    },
    {
        titel: "Verfasser und Absendung",
        zeilen: [
            [{ name: "verfasser", titel: "Verfasser / Funktion" }],
            [
                { name: "abgesandtAn", titel: "Abgesandt an" },
                { name: "abgesandtAm", titel: "Datum / Uhrzeit", klasse: "mittel" },
                { knopf: "Jetzt", id: "jetzt-abgesandt", beschreibung: "Datum und Uhrzeit der Absendung jetzt eintragen" }
            ],
            [{ name: "abgesandtDurch", titel: "Durch" }]
        ]
    }
];

function baueMaske(): void {
    const ziel = el("maske-felder");
    ziel.appendChild(neu("datalist", { id: "liste-stellen" }, ...[...STELLEN.keys()].map(name => neu("option", { value: name }))));
    for (const karte of KARTEN) {
        const abschnitt = neu("section", { className: "karte" }, neu("h3", { textContent: karte.titel }));
        if (karte.hinweis) {
            abschnitt.appendChild(neu("p", { className: "hinweis abschnitt-hinweis", textContent: karte.hinweis }));
        }
        for (const zeile of karte.zeilen) {
            const reihe = neu("div", { className: "zeile" });
            for (const feld of zeile) {
                if ("knopf" in feld) {
                    const knopf = neu("button", { type: "button", id: feld.id, textContent: feld.knopf });
                    knopf.setAttribute("aria-label", feld.beschreibung);
                    reihe.appendChild(knopf);
                    continue;
                }
                reihe.appendChild(baueFeld(feld));
            }
            abschnitt.appendChild(reihe);
        }
        karte.danach?.(abschnitt);
        ziel.appendChild(abschnitt);
    }
}

function baueFeld(feld: Feld): HTMLLabelElement {
    let steuer: Steuer;
    if (feld.art === "wahl") {
        steuer = neu("select", {}, neu("option", { value: "", textContent: "–" }), ...(feld.werte ?? []).map(wert => neu("option", { value: wert, textContent: wert })));
    } else if (feld.mehrzeilig) {
        steuer = neu("textarea", { rows: feld.zeilen ?? 1 });
    } else {
        steuer = neu("input");
        if (feld.art === "liste") {
            if (feld.name in STELLENFELDER) {
                steuer.setAttribute("list", "liste-stellen");
            } else {
                const id = `liste-${feld.name}`;
                steuer.setAttribute("list", id);
                document.body.appendChild(neu("datalist", { id }, ...(feld.werte ?? []).map(wert => neu("option", { value: wert }))));
            }
        }
    }
    steuer.name = feld.name;
    if (feld.platzhalter && !(steuer instanceof HTMLSelectElement)) {
        steuer.placeholder = feld.platzhalter;
    }
    return neu("label", { className: `feld ${feld.klasse ?? ""}`.trim() }, neu("span", { textContent: feld.titel }), steuer);
}

function steuer(name: Textfeld): Steuer {
    return maske.elements.namedItem(name) as Steuer;
}

/** Eine Wahl, die die Auswahl nicht kennt (aus Link oder PDF), bleibt als eigener Eintrag erhalten. */
function setzeSteuer(feld: Steuer, wert: string): void {
    if (feld instanceof HTMLSelectElement && wert !== "" && ![...feld.options].some(option => option.value === wert)) {
        feld.appendChild(neu("option", { value: wert, textContent: wert }));
    }
    feld.value = wert;
    if (feld instanceof HTMLTextAreaElement) {
        anpassen(feld);
    }
}

// ---- Positionen ------------------------------------------------------------------

function bauePositionen(karte: HTMLElement): void {
    karte.append(
        neu("h4", { textContent: "Erforderliche Einheiten" }),
        neu("div", { id: "positionen" }),
        neu("button", { type: "button", id: "position-weitere", className: "weitere-zeile", textContent: "Weitere Position" }),
        baueSuche()
    );
}

function positionZeile(position: Position, nummer: number): HTMLElement {
    const feld = (klasse: string, titelText: string, wert: string, art: "input" | "textarea", breite = "") => {
        const eingabe = neu(art, { className: klasse, value: wert });
        if (eingabe instanceof HTMLTextAreaElement) {
            eingabe.rows = 1;
        } else {
            eingabe.setAttribute("inputmode", "numeric");
        }
        return neu("label", { className: `feld ${breite}`.trim() }, neu("span", { textContent: titelText }), eingabe);
    };
    const entfernen = neu("button", { type: "button", className: "position-entfernen", textContent: "Entfernen" });
    entfernen.setAttribute("aria-label", `Position ${nummer} entfernen`);
    return neu("div", { className: "zeile position" },
        feld("position-anzahl", "Anzahl", position.anzahl ?? "", "input", "schmal"),
        feld("position-einheit", `Einheit ${nummer}`, position.einheit ?? "", "textarea"),
        feld("position-aufgabe", "Einsatzoption, Sonderausstattung", position.aufgabe ?? "", "textarea"),
        entfernen);
}

function positionenDerMaske(): Position[] {
    return [...el("positionen").querySelectorAll<HTMLElement>(".position")].map(zeile => {
        const wert = (klasse: string) => zeile.querySelector<HTMLInputElement | HTMLTextAreaElement>(`.${klasse}`)?.value ?? "";
        return { anzahl: wert("position-anzahl"), einheit: wert("position-einheit"), aufgabe: wert("position-aufgabe") };
    });
}

/** Zeigt die Positionen, mindestens eine leere Zeile. */
function setzePositionen(positionen: readonly Position[]): void {
    const liste = positionen.length > 0 ? positionen : [{}];
    el("positionen").replaceChildren(...liste.map((position, index) => positionZeile(position, index + 1)));
    for (const feld of el("positionen").querySelectorAll("textarea")) {
        anpassen(feld);
    }
}

/** Hängt eine Position an; eine einzelne leere Zeile wird dabei ersetzt. */
function positionHinzu(position: Position): void {
    const bisher = positionenDerMaske().filter(eintrag => Object.values(eintrag).some(wert => (wert ?? "").trim() !== ""));
    setzePositionen([...bisher, position]);
    geaendert();
    kurzmeldung(`„${position.einheit ?? ""}“ als Position ${bisher.length + 1} übernommen.`, () => {
        setzePositionen(bisher);
        geaendert();
    });
}

// ---- Suche in den Stammdaten ---------------------------------------------------------

const HOECHSTENS_TREFFER = 40;
let suchart: "einheit" | "faehigkeit" = "einheit";

function baueSuche(): HTMLElement {
    const herkunft = neu("select", { id: "suche-herkunft" }, neu("option", { value: "", textContent: "Alle Organisationen" }),
        ...HERKUENFTE.map(name => neu("option", { value: name, textContent: name })));
    const arten = neu("div", { className: "suchart" });
    arten.setAttribute("role", "group");
    arten.setAttribute("aria-label", "Art der Suche");
    arten.append(
        neu("button", { type: "button", id: "suchart-einheit", textContent: "Einheit suchen" }),
        neu("button", { type: "button", id: "suchart-faehigkeit", textContent: "Nach Fähigkeit suchen" })
    );
    const treffer = neu("div", { id: "suche-treffer" });
    treffer.setAttribute("aria-live", "polite");
    return neu("div", { className: "suche" },
        neu("h4", { textContent: "Aus den Stammdaten übernehmen" }),
        arten,
        neu("div", { className: "zeile" },
            neu("label", { className: "feld" }, neu("span", { id: "suche-titel", textContent: "Suchbegriff" }), neu("input", { type: "search", id: "suche-text" })),
            neu("label", { className: "feld mittel", id: "suche-herkunft-feld" }, neu("span", { textContent: "Organisation" }), herkunft)),
        neu("p", { className: "hinweis", id: "suche-hinweis" }),
        treffer);
}

function einheitZeile(einheit: KatalogEinheit, aufgabe = ""): HTMLElement {
    const knopf = neu("button", { type: "button", textContent: "Hinzufügen" });
    knopf.setAttribute("aria-label", `${einheit.name} als Position hinzufügen`);
    knopf.addEventListener("click", () => positionHinzu({ anzahl: "1", einheit: einheit.bezeichnung, aufgabe }));
    const angaben = [staerkeText(einheit.staerke) ? `Stärke ${staerkeText(einheit.staerke)}` : "", einheit.fahrzeuge.join(", "), einheit.zusatz].filter(Boolean).join(" · ");
    return neu("li", { className: "treffer" },
        neu("div", {}, neu("strong", { textContent: einheit.name }), neu("span", { className: "nebentext", textContent: ` ${einheit.herkunft}` }),
            neu("div", { className: "nebentext", textContent: angaben })),
        knopf);
}

function zeigeTreffer(): void {
    const text = el<HTMLInputElement>("suche-text").value;
    const herkunft = el<HTMLSelectElement>("suche-herkunft").value;
    const ziel = el("suche-treffer");
    for (const art of ["einheit", "faehigkeit"] as const) {
        el(`suchart-${art}`).setAttribute("aria-pressed", String(suchart === art));
    }
    el("suche-herkunft-feld").hidden = suchart !== "einheit";
    el("suche-hinweis").textContent = suchart === "einheit"
        ? "Einheiten des THW nach StAN, des Einsatzkonzepts Katastrophenschutz Niedersachsen 2017, des Katastrophenschutzes der Länder, der Feuerwehr Niedersachsen und weiterer Organisationen. Sucht in Name, Fahrzeugen und Fundstelle."
        : "Sucht in der Aufgabenmatrix des THW und in den Fähigkeiten des Einsatzkonzepts Katastrophenschutz Niedersachsen 2017 und zeigt, welche Einheit die Aufgabe leistet.";
    if (suchart === "einheit") {
        if (text.trim() === "" && herkunft === "") {
            ziel.replaceChildren();
            return;
        }
        const alle = sucheEinheiten(text, herkunft);
        ziel.replaceChildren(
            neu("p", { className: "nebentext", textContent: alle.length === 0 ? "Keine Einheit gefunden. Die Einheit lässt sich oben frei eintragen." : `${alle.length} ${alle.length === 1 ? "Einheit" : "Einheiten"}${alle.length > HOECHSTENS_TREFFER ? `, die ersten ${HOECHSTENS_TREFFER} angezeigt` : ""}.` }),
            neu("ul", { className: "trefferliste" }, ...alle.slice(0, HOECHSTENS_TREFFER).map(einheit => einheitZeile(einheit))));
        return;
    }
    if (text.trim() === "") {
        ziel.replaceChildren();
        return;
    }
    const alle = sucheFaehigkeiten(text);
    ziel.replaceChildren(
        neu("p", { className: "nebentext", textContent: alle.length === 0 ? "Keine Fähigkeit gefunden." : `${alle.length} ${alle.length === 1 ? "Fähigkeit" : "Fähigkeiten"}${alle.length > 15 ? ", die ersten 15 angezeigt" : ""}.` }),
        ...alle.slice(0, 15).map(faehigkeit => {
            const bedarf = neu("button", { type: "button", textContent: "Als Bedarf übernehmen" });
            bedarf.addEventListener("click", () => {
                const feld = steuer("faehigkeiten");
                const vorher = feld.value;
                setzeSteuer(feld, vorher.trim() ? `${vorher.trimEnd()}\n${faehigkeit.name}` : faehigkeit.name);
                geaendert();
                kurzmeldung(`„${faehigkeit.name}“ in „Bedarf / Fähigkeiten“ übernommen.`, () => {
                    setzeSteuer(feld, vorher);
                    geaendert();
                });
            });
            const gruppen: HTMLElement[] = [];
            for (const stufe of [1, 2, 3, undefined] as const) {
                const einheiten = faehigkeit.einheiten.filter(eintrag => eintrag.stufe === stufe);
                if (einheiten.length > 0) {
                    gruppen.push(
                        neu("h5", { textContent: stufe ? STUFEN[stufe] : "Einheiten" }),
                        neu("ul", { className: "trefferliste" }, ...einheiten.map(eintrag => einheitZeile(eintrag.einheit, faehigkeit.name))));
                }
            }
            const inhalt = neu("details", { className: "faehigkeit" },
                neu("summary", {}, neu("strong", { textContent: faehigkeit.name }), neu("span", { className: "nebentext", textContent: ` ${faehigkeit.herkunft}, ${faehigkeit.einheiten.length} ${faehigkeit.einheiten.length === 1 ? "Einheit" : "Einheiten"}` })),
                ...(faehigkeit.beschreibung ? [neu("p", { className: "nebentext", textContent: faehigkeit.beschreibung })] : []),
                neu("div", { className: "aktionen" }, bedarf),
                ...gruppen);
            inhalt.open = alle.length === 1;
            return inhalt;
        }));
}

// ---- Werte lesen und setzen --------------------------------------------------------

function werteDerMaske(): AnforderungDaten {
    const daten: AnforderungDaten = {};
    for (const name of TEXTFELDER) {
        const wert = steuer(name).value;
        if (wert) {
            daten[name] = wert;
        }
    }
    const positionen = positionenDerMaske().filter(position => Object.values(position).some(wert => (wert ?? "").trim() !== ""));
    if (positionen.length > 0) {
        daten.positionen = positionen;
    }
    if ((maske.elements.namedItem("uebung") as HTMLInputElement).checked) {
        daten.uebung = true;
    }
    return daten;
}

function setzeWerte(daten: AnforderungDaten): void {
    for (const name of TEXTFELDER) {
        setzeSteuer(steuer(name), daten[name] ?? "");
    }
    (maske.elements.namedItem("uebung") as HTMLInputElement).checked = daten.uebung === true;
    setzePositionen(daten.positionen ?? []);
    geaendert();
}

/** Textfelder wachsen mit dem Text, damit nichts versteckt bleibt. */
function anpassen(feld: HTMLTextAreaElement): void {
    feld.style.height = "auto";
    feld.style.height = `${feld.scrollHeight + 2}px`;
}

let entwurfUhr: ReturnType<typeof setTimeout> | undefined;

function geaendert(): void {
    // Ein angezeigter Link gilt nur für den Stand, aus dem er entstand.
    el("link-ausgabe").hidden = true;
    clearTimeout(entwurfUhr);
    entwurfUhr = setTimeout(() => {
        const daten = werteDerMaske();
        merke(ENTWURF, hatInhalt(daten) ? { daten, zeit: Date.now() } : undefined);
        el("entwurf-stand").textContent = hatInhalt(daten) ? `Entwurf auf diesem Gerät gespeichert, ${uhrzeit()} Uhr.` : "";
    }, 400);
    vorschauBald();
}

maske.addEventListener("input", ereignis => {
    const ziel = ereignis.target;
    if (ziel instanceof HTMLElement && ziel.closest(".suche")) {
        zeigeTreffer();
        return;
    }
    if (ziel instanceof HTMLTextAreaElement) {
        anpassen(ziel);
    }
    geaendert();
});

// Auswahl einer Dienststelle aus den Stammdaten: Art, Telefon und E-Mail mitfüllen.
maske.addEventListener("change", ereignis => {
    const ziel = ereignis.target;
    if (!(ziel instanceof HTMLInputElement)) {
        return;
    }
    const mit = STELLENFELDER[ziel.name as Textfeld];
    const stelle = STELLEN.get(ziel.value.trim());
    if (!mit || !stelle) {
        return;
    }
    const art = steuer(mit.art);
    if ([...(art as HTMLSelectElement).options].some(option => option.value === stelle.art)) {
        art.value = stelle.art;
    }
    steuer(mit.telefon).value = stelle.telefon;
    steuer(mit.email).value = stelle.email;
    geaendert();
});
maske.addEventListener("submit", ereignis => ereignis.preventDefault());

maske.addEventListener("click", ereignis => {
    const ziel = ereignis.target;
    if (!(ziel instanceof HTMLButtonElement)) {
        return;
    }
    if (ziel.id === "jetzt-kopf") {
        steuer("datum").value = heute();
        steuer("uhrzeit").value = uhrzeit();
        geaendert();
    } else if (ziel.id === "jetzt-abgesandt") {
        steuer("abgesandtAm").value = `${heute()}, ${uhrzeit()} Uhr`;
        geaendert();
    } else if (ziel.id === "position-weitere") {
        setzePositionen([...positionenDerMaske(), {}]);
        el("positionen").querySelector<HTMLInputElement>(".position:last-child .position-anzahl")?.focus();
    } else if (ziel.classList.contains("position-entfernen")) {
        const vorher = positionenDerMaske();
        const index = [...el("positionen").querySelectorAll(".position")].indexOf(ziel.closest(".position") as Element);
        setzePositionen(vorher.filter((_, nummer) => nummer !== index));
        geaendert();
        if (Object.values(vorher[index] ?? {}).some(wert => (wert ?? "").trim() !== "")) {
            kurzmeldung(`Position ${index + 1} entfernt.`, () => {
                setzePositionen(vorher);
                geaendert();
            });
        }
    } else if (ziel.id === "suchart-einheit" || ziel.id === "suchart-faehigkeit") {
        suchart = ziel.id === "suchart-einheit" ? "einheit" : "faehigkeit";
        zeigeTreffer();
        el("suche-text").focus();
    }
});

// ---- Vorschau und Prüfliste ---------------------------------------------------------

/** Nur zum Messen der Textbreiten; gezeichnet wird in eine eigene PDF. */
const messPdf = new jsPDF({ unit: "mm", format: "a4" });
let vorschauUhr: ReturnType<typeof setTimeout> | undefined;
const VORSCHAU = "anf.vorschau.v1";
let vorschauSichtbar = lies<boolean>(VORSCHAU) !== false;

function vorschauBald(): void {
    clearTimeout(vorschauUhr);
    vorschauUhr = setTimeout(vorschauJetzt, 200);
}

function vorschauJetzt(): void {
    const daten = werteDerMaske();
    el("uebungs-band").hidden = daten.uebung !== true;
    const satz = setzeAnforderung(messPdf, daten, { fusszeile: HERKUNFT, titel: titel(daten), ...optionen() });
    if (vorschauSichtbar) {
        zeigeSeiten(el("vorschau-seiten"), satz.seiten);
    }
    const seiten = satz.seiten.length;
    el("vorschau-stand").textContent = `${seiten === 1 ? "1 Seite" : `${seiten} Seiten`}, Schrift ${String(satz.schriftgroesse).replace(".", ",")} pt`;
    zeigePruefung(daten);
}

function zeigePruefung(daten: AnforderungDaten): void {
    const punkte = hatInhalt(daten) ? pruefe(daten) : [];
    const fehlt = punkte.filter(punkt => punkt.art === "fehlt").length;
    el("pruefung-stand").textContent = !hatInhalt(daten)
        ? "Die Maske ist leer."
        : punkte.length === 0 ? "Alle Angaben sind da." : `${fehlt} ${fehlt === 1 ? "Angabe fehlt" : "Angaben fehlen"}, ${punkte.length - fehlt} ${punkte.length - fehlt === 1 ? "Hinweis" : "Hinweise"}.`;
    el("pruefung-fuellen").hidden = fehlt === 0;
    el("pruefung-liste").replaceChildren(...punkte.map(punkt => {
        const knopf = neu("button", { type: "button", className: "link", textContent: punkt.text });
        knopf.addEventListener("click", () => {
            const ziel = punkt.feld === "positionen" ? el("positionen").querySelector<HTMLElement>(".position-einheit") : steuer(punkt.feld);
            ziel?.scrollIntoView({ behavior: "smooth", block: "center" });
            ziel?.focus({ preventScroll: true });
        });
        return neu("li", { className: punkt.art }, neu("span", { className: "marke", textContent: punkt.art === "fehlt" ? "Fehlt" : "Hinweis" }), knopf);
    }));
}

el("pruefung-fuellen").addEventListener("click", () => {
    const vorher = werteDerMaske();
    setzeWerte(fuelleOffene(vorher));
    kurzmeldung("Offene Angaben mit „noch nicht bekannt“ gefüllt.", () => setzeWerte(vorher));
});

// ---- Aktionen der Maske ------------------------------------------------------------

async function pdfEinzeln(): Promise<{ blob: Blob; name: string }> {
    const daten = werteDerMaske();
    const { pdf } = await erzeugePdf(daten, optionen());
    return { blob: pdf.output("blob"), name: dateiname(new Date(), daten.nummer ?? "") };
}

el("einzeln-pdf").addEventListener("click", async () => {
    try {
        const { blob, name } = await pdfEinzeln();
        herunterladen(blob, name);
        kurzmeldung(`${name} heruntergeladen.`);
    } catch (fehler) {
        kurzmeldung(`Die PDF ließ sich nicht erzeugen: ${fehlertext(fehler)}`);
    }
});

el("einzeln-drucken").addEventListener("click", async () => {
    // Das Fenster sofort im Klick öffnen; erst danach entsteht die PDF
    // asynchron. Sonst sperren manche Browser das Fenster als Popup.
    const fenster = window.open("", "_blank");
    try {
        const { blob, name } = await pdfEinzeln();
        const url = URL.createObjectURL(blob);
        if (fenster && !fenster.closed) {
            fenster.location.href = url;
        } else {
            herunterladen(blob, name);
            kurzmeldung("Der Browser hat das neue Fenster gesperrt; die PDF wurde stattdessen heruntergeladen.");
        }
        setTimeout(() => URL.revokeObjectURL(url), 120_000);
    } catch (fehler) {
        fenster?.close();
        kurzmeldung(`Die PDF ließ sich nicht erzeugen: ${fehlertext(fehler)}`);
    }
});

/**
 * Schreibt den Link in die Zwischenablage. Geht das nicht (kein sicherer
 * Kontext, verweigert), steht er markiert in einem Textfeld.
 */
async function kopiereLink(link: Promise<string>): Promise<void> {
    let kopiert = false;
    try {
        // Mit ClipboardItem beginnt das Schreiben noch im Klick, während der
        // Link entsteht; Safari erlaubt die Zwischenablage nur so.
        await navigator.clipboard.write([new ClipboardItem({ "text/plain": link.then(text => new Blob([text], { type: "text/plain" })) })]);
        kopiert = true;
    } catch {
        try {
            await navigator.clipboard.writeText(await link);
            kopiert = true;
        } catch {
            kopiert = false;
        }
    }
    let text: string;
    try {
        text = await link;
    } catch (fehler) {
        kurzmeldung(`Der Link ließ sich nicht erzeugen: ${fehlertext(fehler)}`);
        return;
    }
    const lang = text.length > LANGER_LINK ? " Achtung: Manche Messenger kürzen so lange Links; dann besser die PDF schicken." : "";
    if (kopiert) {
        el("link-ausgabe").hidden = true;
        kurzmeldung(`Link kopiert, ${tausender(text.length)} Zeichen. Die Daten stecken im Link, kein Server erhält sie.${lang}`, undefined, lang ? 12_000 : 5_000);
        return;
    }
    const feld = el<HTMLInputElement>("link-feld");
    feld.value = text;
    el("link-ausgabe").hidden = false;
    feld.focus();
    feld.select();
    kurzmeldung(`Der Browser lässt nicht in die Zwischenablage schreiben. Der Link (${tausender(text.length)} Zeichen) steht markiert unter den Knöpfen zum Kopieren.${lang}`, undefined, 12_000);
}

el("einzeln-link").addEventListener("click", () => {
    const daten = werteDerMaske();
    if (!hatInhalt(daten)) {
        kurzmeldung("Die Maske ist leer, es gibt noch nichts zu teilen.");
        return;
    }
    void kopiereLink(kodiere(daten).then(kodiert => linkMitDaten(location.origin + location.pathname, kodiert)));
});
el<HTMLInputElement>("link-feld").addEventListener("focus", ereignis => (ereignis.target as HTMLInputElement).select());

/** Übernimmt eine Anforderung aus Link oder PDF; der bisherige Stand lässt sich zurückholen. */
function uebernimm(daten: AnforderungDaten, meldung: string): void {
    const vorher = werteDerMaske();
    setzeWerte(daten);
    kurzmeldung(meldung, hatInhalt(vorher) ? () => setzeWerte(vorher) : undefined);
}

/**
 * Steht `#a=…` in der Adresse, kommt die Anforderung in die Maske. Das Fragment
 * fällt danach aus der Adresse, damit ein Neuladen sie nicht noch einmal setzt.
 */
async function anforderungAusLink(): Promise<void> {
    const kodiert = datenAusFragment(location.hash);
    if (kodiert === undefined) {
        return;
    }
    history.replaceState(history.state, "", location.pathname + location.search);
    try {
        uebernimm(await dekodiere(kodiert), "Anforderung aus Link übernommen.");
    } catch (fehler) {
        kurzmeldung(`Der Link ließ sich nicht übernehmen. ${fehlertext(fehler)} Vielleicht wurde er beim Weitergeben gekürzt. Der Entwurf bleibt unverändert.`, undefined, 12_000);
    }
}

el("einzeln-naechster").addEventListener("click", () => {
    const vorher = werteDerMaske();
    const folge = naechsteAnforderung(vorher);
    setzeWerte(folge);
    steuer("thema").focus();
    kurzmeldung(`Nächste Anforderung${folge.nummer ? `, Anf.-Nr. ${folge.nummer}` : ""}.`, () => setzeWerte(vorher));
});

el("einzeln-leeren").addEventListener("click", () => {
    const vorher = werteDerMaske();
    if (!hatInhalt(vorher)) {
        return;
    }
    setzeWerte({});
    kurzmeldung("Alle Felder geleert.", () => setzeWerte(vorher));
});

el("zur-vorschau").addEventListener("click", () => {
    el(vorschauSichtbar ? "vorschau" : "abschluss").scrollIntoView({ behavior: "smooth", block: "start" });
});

/** Ohne Vorschau nimmt die Maske die ganze Breite; die Textfelder werden dabei niedriger. */
function zeigeVorschauSchalter(): void {
    el("ansicht-einzeln").querySelector(".arbeitsflaeche")?.classList.toggle("ohne-vorschau", !vorschauSichtbar);
    el("vorschau-inhalt").hidden = !vorschauSichtbar;
    const schalter = el("vorschau-schalter");
    schalter.textContent = vorschauSichtbar ? "Vorschau ausblenden" : "Vorschau einblenden";
    schalter.setAttribute("aria-expanded", String(vorschauSichtbar));
    for (const feld of maske.querySelectorAll("textarea")) {
        anpassen(feld);
    }
}

el("vorschau-schalter").addEventListener("click", () => {
    vorschauSichtbar = !vorschauSichtbar;
    merke(VORSCHAU, vorschauSichtbar ? undefined : false);
    zeigeVorschauSchalter();
    if (vorschauSichtbar) {
        vorschauJetzt();
    } else {
        el("vorschau-seiten").replaceChildren();
    }
});

// ---- PDF wieder einlesen ---------------------------------------------------------------

async function leseDatei(datei: File): Promise<void> {
    const fehler = el("einzeln-fehler");
    fehler.hidden = true;
    try {
        const bytes = await datei.arrayBuffer();
        if (!istPdf(datei.name, datei.type, bytes)) {
            throw new Error("Das ist keine PDF. Einlesen lassen sich nur PDFs aus dieser App.");
        }
        uebernimm(await leseAusPdf(bytes), `Anforderung aus ${datei.name} übernommen.`);
    } catch (grund) {
        fehler.textContent = fehlertext(grund);
        fehler.hidden = false;
    }
}

const dateiEingabe = el<HTMLInputElement>("einzeln-datei");
const dateiZiel = el("einzeln-ziel");
dateiEingabe.addEventListener("change", () => {
    const datei = dateiEingabe.files?.[0];
    dateiEingabe.value = "";
    if (datei) {
        void leseDatei(datei);
    }
});
dateiZiel.addEventListener("dragover", () => dateiZiel.classList.add("ueber"));
dateiZiel.addEventListener("dragleave", () => dateiZiel.classList.remove("ueber"));

// Eine Datei irgendwo auf die Seite fallen gelassen: nicht die Seite verlassen
// und die Datei öffnen, sondern einlesen. Gezogener Text bleibt unberührt.
const mitDatei = (ereignis: DragEvent) => Boolean(ereignis.dataTransfer?.types.includes("Files"));
document.addEventListener("dragover", ereignis => {
    if (mitDatei(ereignis)) {
        ereignis.preventDefault();
    }
});
document.addEventListener("drop", ereignis => {
    if (!mitDatei(ereignis)) {
        return;
    }
    ereignis.preventDefault();
    dateiZiel.classList.remove("ueber");
    const datei = ereignis.dataTransfer?.files[0];
    if (datei) {
        void leseDatei(datei);
    }
});

// ---- Start ------------------------------------------------------------------------

baueMaske();
setzePositionen([]);
zeigeTreffer();
zeigeEinstellungen();
const entwurf = lies<{ daten: AnforderungDaten; zeit: number }>(ENTWURF);
if (entwurf?.daten && hatInhalt(entwurf.daten)) {
    setzeWerte(entwurf.daten);
    const zeit = new Date(entwurf.zeit);
    el("entwurf-stand").textContent = `Entwurf vom ${zwei(zeit.getDate())}.${zwei(zeit.getMonth() + 1)}. um ${zwei(zeit.getHours())}:${zwei(zeit.getMinutes())} Uhr wiederhergestellt.`;
}
vorschauJetzt();
zeigeVorschauSchalter();
void anforderungAusLink();
addEventListener("hashchange", () => void anforderungAusLink());
el("fassung").textContent = `Fassung ${__FASSUNG__}.`;

if ("serviceWorker" in navigator && import.meta.env.PROD) {
    navigator.serviceWorker.register("./sw.js").then(() => {
        el("offline-stand").hidden = false;
    }).catch(() => undefined);
}
