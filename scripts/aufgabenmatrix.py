#!/usr/bin/env python3
"""Erzeugt web/src/stammdaten/aufgaben.ts aus der Tabelle
„Zuordnung Aufgabe – Teileinheit“ (Blätter „Aufgabenmatrix“ und „Aufgaben Nr.“).

Aufruf:  python3 scripts/aufgabenmatrix.py <Zuordnung_Aufgabe_Teileinheit.xlsx>

Die Tabelle selbst liegt nicht im Repository. Braucht openpyxl.
"""
import json
import re
import sys
from pathlib import Path

import openpyxl

# Spaltenkopf der Matrix -> Codes der Einheitstypen (einheiten.ts). „B“ gilt
# für beide Bergungsgruppen. „MD“ fehlt: Die Spalte ist in der Tabelle ein
# Vorschlag ohne StAN, der sich keinem Einheitstyp zuordnen lässt.
SPALTEN = {
    "B": [4, 5], "Brb": [11], "BT": [23], "E": [25], "ENT": [34], "ESS": [20], "F": [42], "I": [24],
    "K(A)": [43], "K(B)": [44], "Log-MW": [37], "MHP": [21], "N": [16],
    "ÖL (A)": [30], "ÖL (B)": [31], "ÖL (C)": [32], "O (A)": [12], "O (B)": [13], "O (C)": [14],
    "R(A)": [6], "R (B)": [7], "R (C)": [8], "SB (A)": [18], "SB (B)": [19], "TS": [39], "Sp": [15],
    "TW": [26], "UL": [22], "Log-V": [38], "W (A)": [9], "W (B)": [10],
    "WP (A)": [27], "WP (B)": [28], "WP (C)": [29], "ZTr TZ": [3], "ZTr-Log": [36], "ZTr-FK": [41],
    "OV": [46], "BR 500": [40], "SEEBA": [17], "SEEWA": [33], "SEElift": [35], "Stab": [45], "VOST": [2], "MT": [1],
}
OHNE = {"MD"}
ERGAENZUNG = {"und", "oder", "als", "sowie", "bzw"}


def sauber(text: str) -> str:
    """Trennstriche aus dem Zeilenumbruch der Vorlage entfernen, Ergänzungsstriche („Netz- und“) behalten."""
    text = re.sub(r"\s+", " ", text.replace("-\n", "- ")).strip()

    def fuge(treffer: re.Match) -> str:
        davor, danach = treffer.group(1), treffer.group(2)
        wort = re.match(r"\w+", danach).group(0)
        if wort in ERGAENZUNG:
            return f"{davor}- {danach}"
        if wort[0].isupper():
            return f"{davor}-{danach}"
        return f"{davor}{danach}"

    return re.sub(r"(\w)- (\w+)", fuge, text)


def main() -> None:
    mappe = openpyxl.load_workbook(sys.argv[1])
    aufgaben = {}
    for zeile in mappe["Aufgaben Nr."].iter_rows(values_only=True):
        if zeile[0] and zeile[1]:
            aufgaben[int(zeile[0])] = (sauber(str(zeile[1])), sauber(str(zeile[2] or "")))

    zeilen = list(mappe["Aufgabenmatrix"].iter_rows(values_only=True))
    kopf = [str(zelle).strip() if zelle is not None else "" for zelle in zeilen[0]]
    unbekannt = [name for name in kopf[1:] if name and name not in {k.strip() for k in SPALTEN} and name not in OHNE]
    if unbekannt:
        sys.exit(f"Unbekannte Spalten: {unbekannt}")
    spalten = {name.strip(): codes for name, codes in SPALTEN.items()}

    zuordnung = {}
    for zeile in zeilen[1:]:
        if not isinstance(zeile[0], int) or zeile[0] not in aufgaben:
            continue
        stufen = {}
        for index, wert in enumerate(zeile):
            if index == 0 or wert not in (1, 2, 3) or kopf[index] not in spalten:
                continue
            for code in spalten[kopf[index]]:
                stufen[code] = wert
        zuordnung[zeile[0]] = stufen

    eintraege = []
    for nummer in sorted(aufgaben):
        name, beschreibung = aufgaben[nummer]
        stufen = zuordnung.get(nummer, {})
        paare = ", ".join(f"{code}: {stufen[code]}" for code in sorted(stufen))
        eintraege.append(
            f"    {{ nr: {nummer}, name: {json.dumps(name, ensure_ascii=False)}, "
            f"beschreibung: {json.dumps(beschreibung, ensure_ascii=False)}, einheiten: {{ {paare} }} }}".replace("{  }", "{}"))

    ziel = Path(__file__).resolve().parent.parent / "web" / "src" / "stammdaten" / "aufgaben.ts"
    ziel.write_text(
        "// ERZEUGT von scripts/aufgabenmatrix.py, nicht von Hand ändern.\n"
        "// Quelle: Tabelle „Zuordnung Aufgabe – Teileinheit“ (2023), Blätter „Aufgabenmatrix“ und „Aufgaben Nr.“.\n\n"
        "/** Stufe, mit der eine Teileinheit einer Aufgabe zugeordnet ist, wie in der Matrix eingetragen. */\n"
        "export type Stufe = 1 | 2 | 3;\n\n"
        "export interface Aufgabe {\n"
        "    /** Nummer der Aufgabe in der Matrix. */\n"
        "    readonly nr: number;\n"
        "    readonly name: string;\n"
        "    readonly beschreibung: string;\n"
        "    /** Code des Einheitstyps (einheiten.ts) zur Stufe. */\n"
        "    readonly einheiten: Readonly<Record<number, Stufe>>;\n"
        "}\n\n"
        "export const AUFGABEN: readonly Aufgabe[] = [\n" + ",\n".join(eintraege) + "\n];\n",
        encoding="utf-8")
    print(f"{len(eintraege)} Aufgaben, {sum(len(v) for v in zuordnung.values())} Zuordnungen -> {ziel}")


if __name__ == "__main__":
    main()
