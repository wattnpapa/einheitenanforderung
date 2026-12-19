# Einheitenanforderung

Web-Anwendung, mit der sich eine Kräfteanforderung am Bildschirm ausfüllen und als PDF weitergeben lässt. Der Vordruck folgt dem Formblatt „Kräfteanforderung“ des THW und trägt zusätzlich die Angaben der Ticketmaske: Thema, Priorität, Status, Bedarf und Fähigkeiten, Art der Ressource, Einsatzbeginn am Einsatzort, Einsatzdauer, Logistik, Führung und Verbindung, S-Funktion und Kürzel des Erstellers, Empfänger. Eine Anforderung hat eine Nummer und beliebig viele Positionen, jede mit Anzahl, Einheit, Einsatzoption und Sonderausstattung.

Angefordert werden können Einheiten des THW und anderer Organisationen. Die Stammdaten umfassen 49 Einheitstypen des THW nach StAN mit Stärke und Fahrzeugen, 18 Einheiten und Verbände aus dem Einsatzkonzept Katastrophenschutz Niedersachsen 2017 und 335 Einheitentypen, die aus den Beispielbögen von erfassungsbogen.app abgeleitet sind: Katastrophenschutz aus zwölf Ländern, Feuerwehr Niedersachsen, DLRG, DRK, ASB, Einheiten des Bundes und der Bundeswehr. Jede Einheit lässt sich auch frei eintragen. Für die Felder „Anforderung an“, „Anforderung durch“ und die Unterstellung in der Behördenstruktur stehen 669 Ortsverbände, 66 Regionalstellen und 8 Landesverbände des THW zur Auswahl; Telefon und E-Mail kommen dann aus den Stammdaten.

Wer nicht weiß, welche Einheit eine Aufgabe leistet, sucht nach der Fähigkeit. Die Suche läuft über die 155 Aufgaben der Tabelle „Zuordnung Aufgabe – Teileinheit“ (2023) des THW und über die Aufgaben und Fähigkeiten aus dem niedersächsischen Einsatzkonzept. Beim THW sind die Treffer nach Kernaufgabe, weiterer Aufgabe und Grundbefähigung sortiert.

Eine Prüfliste vergleicht die Eingaben mit den Grundsätzen für die Anforderung von Kräften und Mitteln. Sie nennt fehlende Angaben wie Nummer, Einsatzbeginn, frühestes und spätestes Eintreffen, Einsatzdauer, Unterstellung, Verbleib der Ausstattung, Logistik und „Wo bis wann melden“, weist auf Abkürzungen und auf „ab sofort“ hin und rechnet den Vorlauf zwischen Anforderung und Einsatzbeginn aus. Ein Knopf trägt in offene Felder „noch nicht bekannt“ ein. Die PDF entsteht auch mit offenen Punkten.

Die Anwendung läuft vollständig im Browser, nach dem ersten Aufruf auch ohne Netz. Eingaben bleiben auf dem Gerät. Die PDF trägt die Felder zusätzlich in ihren Metadaten und lässt sich deshalb wieder einlesen; „Link teilen“ legt sie in den Teil der Adresse hinter „#“, den der Browser nicht an den Server schickt.

## Entwicklung

```bash
npm install
```

```bash
npm run web
```

```bash
npx vitest run --coverage
```

```bash
npm run web:build
```

`npm run beispiel` schreibt Beispiel-PDFs nach `ausgabe/`. Der Satz des Vordrucks liegt als kleine Bibliothek in `src/` und braucht nur jsPDF:

```ts
import { jsPDF } from "jspdf";
import { zeichneAnforderung } from "einheitenanforderung";

const pdf = new jsPDF({ unit: "mm", format: "a4" });
zeichneAnforderung(pdf, {
    nummer: "BR-162",
    auftrag: "Entlastung des Sieltiefs durch Pumparbeiten über den Deich.",
    positionen: [{ anzahl: "2", einheit: "Fachgruppe Wasserschaden/Pumpen (B)", aufgabe: "Pumpstrecke, je 15 000 l/min" }]
});
pdf.save("anforderung.pdf");
```

## Stammdaten

Die Dateien unter `web/src/stammdaten/` werden von Skripten erzeugt, bis auf `nds2017.ts`, die von Hand aus dem Einsatzkonzept übertragen ist. `node scripts/stammdaten.mjs <Pfad zu bos-vokabulare>` schreibt Einheitstypen und Dienststellen des THW, `node scripts/einheiten-weitere.mjs <Pfad zu erfassungsbogen>` die Einheiten anderer Organisationen, `python3 scripts/aufgabenmatrix.py <xlsx>` die Aufgabenmatrix. Die Ausgangsdokumente selbst liegen nicht im Repository.

## Kommerzielle Dienstleistungen

Die Software steht unter der EUPL-1.2 und darf im Rahmen dieser Lizenz frei genutzt, verändert und weitergegeben werden. Unabhängig davon bietet Johannes Rudolph Behörden, Organisationen und Unternehmen gewerbliche Dienstleistungen rund um die Anwendung an: Einführung und Beratung, Softwarepflege, individuelle Weiterentwicklung, Schulung, Bereitstellung und Dokumentation. Sie werden einzeln vereinbart und ändern nichts an den Rechten aus der Lizenz. Die Nutzung der frei verfügbaren Software setzt keinen Dienstleistungsvertrag voraus.

Einzelheiten und Kontakt: Seite „Dienstleistungen“ der Web-App (`web/dienstleistungen.html`)

Fehlermeldungen und Beiträge laufen wie bisher über Issues und Pull Requests; darauf besteht kein Anspruch auf Bearbeitung in einer bestimmten Frist.

## Lizenz

EUPL-1.2. Kein amtliches Angebot der Bundesanstalt Technisches Hilfswerk. Das Repository enthält kein THW-Zeichen; ein Logo für den Kopf bringt der Nutzer selbst mit.
