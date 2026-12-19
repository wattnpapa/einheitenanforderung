# Prüfbericht: gewerbliche Dienstleistungen

Repository: Einheitenanforderung (Kräfteanforderung). Stand: 2026-12-19. Dieser Bericht ist ein Arbeitspapier für die Durchsicht und wird nicht mit der Website ausgeliefert. Er ersetzt keine Rechtsberatung.

Ziel der Änderung: Die Anwendung bleibt freie Software und kostenlos. Daneben bietet Johannes Rudolph Dienstleistungen gewerblich an. Aussagen, die dem widersprachen, sind berichtigt; an Lizenz, Funktionsumfang und Datenflüssen der Anwendung hat sich nichts geändert.

## Festgestellte Lizenz

EUPL-1.2 (`LICENSE`, `package.json`), Copyright Johannes Rudolph. Datei unverändert. Keine Lizenzhinweise Dritter geändert, keine Abhängigkeit hinzugefügt, keine Lizenzschlüssel, Bezahlschranken, Werbung, Anmeldung oder Telemetrie eingeführt.

## Geänderte Dateien

- README.md
- web/dienstleistungen.html (neu)
- web/impressum.html
- web/datenschutz.html
- web/index.html
- web/src/stil.css
- web/vite.config.ts

## Frühere widersprüchliche Aussagen

- `web/impressum.html`: das Angebot sei ein „privates, nicht gewerbliches Projekt“.

## Umgesetzte Änderungen

- Seite `dienstleistungen.html` mit den sechs Leistungsbereichen und mailto-Schaltfläche, als Einstiegspunkt im Vite-Build und im Offline-Speicher. Ohne Canonical, weil das Repository keine eigene Domain führt.
- Fußzeile aller Seiten: Verweis „Dienstleistungen“. Maske, Prüfliste, Vorschau und PDF unverändert.
- Impressum berichtigt und um „Gewerbliche Dienstleistungen“ ergänzt; Datenschutzerklärung um Abschnitt 6 „Kontakt per E-Mail“.
- README: Abschnitt „Kommerzielle Dienstleistungen“.
- Die Seite nennt keine Preise, keine zugesagten Reaktionszeiten oder Verfügbarkeiten und keine Zertifikate. Sie trennt Lizenzrechte von vertraglich vereinbarten Leistungen und enthält den Unabhängigkeitshinweis (kein Angebot des THW, des BBK oder anderer genannter Stellen).
- Kontakt ausschließlich über einen mailto-Verweis; die Website erhebt dadurch keine neuen Daten.

## Fehlende Geschäftsangaben

Nichts davon wurde erfunden oder als Platzhalter veröffentlicht. Vor dem Start des Angebots zu klären und danach im Impressum nachzutragen:

- Bezeichnung, unter der das Gewerbe geführt wird. Die Seiten nennen nur „Johannes Rudolph“. Ob das angemeldete Gewerbe einen anderen Namen trägt oder über eine Gesellschaft läuft (und dann mit Rechtsform, Vertretungsberechtigten und Registereintrag zu nennen wäre), ist aus den Repositories nicht zu erkennen. „WattnPapa“ wird nirgends als Unternehmen bezeichnet.
- Umsatzsteuer-Identifikationsnummer nach § 27a UStG oder Wirtschafts-Identifikationsnummer, falls vorhanden (§ 5 Abs. 1 Nr. 6 DDG). Bei Kleinunternehmerregelung entfällt die Angabe; welcher Fall gilt, ist nicht bekannt. Die persönliche Steuernummer gehört nicht ins Impressum.
- Handelsregister oder anderes Register samt Nummer, falls eingetragen (§ 5 Abs. 1 Nr. 4 DDG).
- Zweiter Weg für eine schnelle Kontaktaufnahme neben der E-Mail-Adresse (§ 5 Abs. 1 Nr. 2 DDG, üblich: Telefonnummer). Heute steht nur die E-Mail-Adresse dort.
- Ladungsfähige Geschäftsanschrift. Veröffentlicht ist die bestehende Anschrift; ob sie die des Gewerbes ist, wurde nicht geprüft.
- Geschäftliche E-Mail-Adresse. Auf ausdrückliche Entscheidung bleibt `johannes.rudolph@thw-oldenburg.de` auch für Anfragen zu Dienstleistungen stehen, siehe „Rechtlich zu prüfen“.
- Hinweis nach § 36 VSBG zur Verbraucherschlichtung, falls sich das Angebot auch an Verbraucher richtet. Die Seite spricht Behörden, Organisationen und Unternehmen an; ein Hinweis fehlt.
- Angaben zu einer Berufs- oder Betriebshaftpflicht werden nicht gemacht und sind für diese Tätigkeit nach DDG nicht vorgeschrieben.

## Mögliche Lizenzfragen

- npm-Abhängigkeiten überwiegend MIT, Apache-2.0, ISC, BSD, nur zur Entwicklungszeit; jsPDF (MIT) als Peer-Abhängigkeit.
- Stammdaten unter `web/src/stammdaten/` sind aus THW-Unterlagen erzeugt (StAN-Einheiten, Aufgabenmatrix, Katalog NDS 2017). Die Ausgangsdokumente liegen bewusst nicht im Repository; welche Nutzungsrechte an den abgeleiteten Daten bestehen, ist nicht dokumentiert.
- Der Vordruck Kräfteanforderung ist ein Formular des THW, siehe „Rechtlich zu prüfen“.

## Rechtlich zu prüfen

- Impressum insgesamt gegen § 5 DDG und § 18 Abs. 2 MStV, sobald die fehlenden Angaben vorliegen.
- E-Mail-Adresse `johannes.rudolph@thw-oldenburg.de`: Sie liegt auf einer Domain des THW-Ortsverbands und dient jetzt auch gewerblichen Anfragen. Das läuft der Trennung von Ehrenamt und Gewerbe entgegen, die die Seiten zusagen, kann als Nähe zum THW gelesen werden und berührt möglicherweise Vorgaben des THW zur Nutzung dienstlicher Postfächer. Wer das Postfach betreibt und ob es dafür einen Auftragsverarbeitungsvertrag braucht, ist offen. Empfehlung: eigene geschäftliche Adresse; sie steht je Repository an wenigen Stellen (Suche nach `thw-oldenburg.de`).
- Abschnitt „Kontakt per E-Mail“ der Datenschutzerklärung (Art. 6 Abs. 1 lit. f und lit. b DSGVO, Löschung nach Erledigung): Aufbewahrungsfristen für Geschäftspost nach § 147 AO und § 257 HGB sind nur allgemein als „Aufbewahrungspflicht“ erwähnt.
- Verhältnis zur Nebentätigkeit: ob Arbeitgeber oder THW die gewerbliche Tätigkeit genehmigen oder angezeigt bekommen müssen, liegt außerhalb der Repositories.
- EUPL-1.2 und beauftragte Erweiterungen: Die Seite sagt, über das Einfließen in die freie Fassung werde „im Einzelfall vereinbart“. Wird eine Erweiterung an den Auftraggeber weitergegeben, gilt für das abgeleitete Werk die Copyleft-Klausel der EUPL (Art. 5); als alleiniger Rechteinhaber kann Johannes Rudolph daneben anders lizenzieren. Das setzt voraus, dass fremde Beiträge (Pull Requests) keine eigenen Rechte Dritter im Code hinterlassen haben. Eine Beitragsvereinbarung (CLA/DCO) gibt es nicht.
- Vertragsmuster (AGB, EVB-IT-Tauglichkeit, Haftung, Auftragsverarbeitung bei Betrieb für Kunden) existieren nicht und waren nicht Teil dieser Arbeit.
- Unabhängigkeitshinweis und Nennung von THW, BBK und anderen Organisationen: Formulierung vorhanden, markenrechtliche Bewertung der Namensnennung (§ 23 MarkenG) steht aus.
- Stammdaten und Vordruck: Herkunft aus internen THW-Unterlagen und deren Verwendung im Umfeld eines gewerblichen Angebots.

## Testergebnisse

- `npm run typecheck`: bestanden.
- `npx vitest run`: 5 Dateien, 28 Tests bestanden.
- `npm run web:build`: bestanden; Seite in `sw.js` vorgehalten.
- Keine Reichweitenmessung, keine neuen Anfragen an fremde Server.
- `LICENSE` laut `git diff` unverändert.
- Nichts wurde veröffentlicht: kein Merge nach `main`, kein Release, kein Deployment. Die Änderungen liegen auf dem Branch `claude/practical-shannon-t3rxa6`.
