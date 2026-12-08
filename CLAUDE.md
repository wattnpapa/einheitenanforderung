# CLAUDE.md

Bibliothek, die die Kräfteanforderung (Vordruck des THW plus Felder der Ticketmaske)
mit jsPDF als PDF setzt, dazu eine Web-App in `web/`. Aufbau und Gestaltung folgen
`wattnpapa/einsatzauftrag`.

## Befehle

```bash
npm install
npx vitest run --coverage
npm run typecheck
npm run build        # tsc → dist/
npm run beispiel     # Beispiel-PDFs → ausgabe/
npm run web          # Web-App im Entwicklungsserver
npm run web:build    # Web-App → dist-web/, GitHub Pages
```

## Regeln

- `src/satz.ts` rechnet den Satz als Liste von Zeichenelementen, `src/zeichnen.ts`
  zeichnet sie. Die Web-Vorschau (`web/src/vorschau.ts`) nutzt dieselbe Liste.
- Jeder Block besteht aus einzelnen Textzeilen und kann überall umbrechen. Text wird
  nie abgeschnitten. Automatische Schrift 10–8 pt, wenn das eine Seite spart.
- `jspdf` bleibt Peer-Abhängigkeit, keine Laufzeit-Abhängigkeiten dazunehmen.
- Kein THW-Zeichen und keine Ausgangsdokumente (xlsx, docx, pdf) im Repository.
- Felder der Maske: `TEXTFELDER` in `web/src/felder.ts` und `AnforderungDaten` in
  `src/daten.ts` gehören zusammen. Prüfliste (`pruefe`) ebenfalls in `felder.ts`, ohne DOM.
- Stammdaten unter `web/src/stammdaten/` sind erzeugt (siehe README), nur
  `nds2017.ts` ist von Hand gepflegt. Stufen der Aufgabenmatrix: 1 Kernaufgabe,
  2 weitere Aufgabe, 3 Grundbefähigung; Spalte MD ist bewusst ausgelassen.
- Lokaler Speicher mit Präfix `anf.`, Cache des Service Workers mit `anf-`.
  Keine Reichweitenmessung, keine Anfragen an fremde Server.
- Relative Imports mit `.js`-Endung (ESM für Node).
- Commits: Conventional Commits.
