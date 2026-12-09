# Republik-Atlas

Eine interaktive, moderne Web-Karte zur deutschen Politik auf Bundes- und Landesebene (**Stand: Dezember 2026**).

## Funktionen

- **Interaktive Deutschlandkarte (16 Bundesländer):** Zeigt regierende Parteien in den intuitiven Originalfarben, Koalitionsbündnisse, Regierungschefs mit offiziellen Porträtfotos, Bundesrat-Stimmen und Wahlkalender.
- **4 Karten-Modi & Partei-Filter:** Umschaltbar zwischen *Regierungspartei*, *Regierungsform*, *Bundesrat* und *Wahlkalender* – inklusive interaktivem Partei-Filter in der Legende.
- **Aktuelles-Tab:** Chronologische Übersicht der jüngsten Beschlüsse aus Bundestag, Bundesrat, Bundeskabinett und Landesparlamenten (inkl. Abstimmungsergebnissen, anstehenden Terminen und direkten Quellenverweisen).
- **Entscheidungen-Archiv:** Über 40 dokumentierte politische Beschlüsse und Gesetze (2025–2026) mit Suche sowie Filtern nach Ebene, Themenbereich und Partei.
- **Parteien-Kompendium:** Sachliche Dossiers zu CDU, CSU, SPD, Bündnis 90/Die Grünen, AfD, Die Linke, BSW, FDP und Freien Wählern mit Parteispitze, Mitgliederzahlen, Bundestagswahl-2025-Ergebnissen und Positionen in fünf Themenfeldern.
- **Bund-Übersicht:** Zusammensetzung des 21. Deutschen Bundestages (630 Sitze) und Stimmenverteilung im Bundesrat (69 Stimmen).

## Lokal starten

Die Anwendung besteht vollständig aus statischen Dateien (HTML, CSS, ES-Module JavaScript, GeoJSON) ohne Build-Schritt oder Abhängigkeiten:

```bash
python3 -m http.server 8123
```

Anschließend im Browser öffnen: `http://127.0.0.1:8123/`

## Veröffentlichung auf GitHub Pages

1. Neues öffentliches Repository **`republik-atlas`** auf GitHub anlegen.
2. Dieses lokale Repository verbinden und pushen:
   ```bash
   git remote add origin https://github.com/<DEIN-USERNAME>/republik-atlas.git
   git push -u origin main
   ```
3. In den Repository-Einstellungen unter **Settings → Pages** als Quelle **Deploy from a branch** (`main`, `/ (root)`) auswählen und speichern.

## Quellen & Bildnachweise

- **Politische Daten & Beschlüsse:** Deutscher Bundestag (`bundestag.de`), Bundesrat (`bundesrat.de`), Bundesregierung (`bundesregierung.de`), Die Bundeswahlleiterin (`bundeswahlleiterin.de`), Bundeszentrale für politische Bildung (`bpb.de`), Landesregierungen & Landesparlamente.
- **Karten-Geometrie:** GeoJSON der deutschen Bundesländer (`isellsoap/deutschlandGeoJSON`).
- **Porträts:** Offizielle Politiker-Porträts über Wikimedia Commons / deutschsprachige Wikipedia (siehe `assets/portraits/manifest.json`).
