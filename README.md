# Werkverzeichnis Barbara Hammann

Online-Werkverzeichnis auf Basis von [Craft CMS 5](https://craftcms.com/docs/5.x/) (Solo-Edition).
Jedes Werk hat eine eigene Seite mit Bildern, Beschreibung und einem Datenblock
(Technik, Material, Besitz, Ausstellungen, Querverweise usw.).

## Voraussetzungen

- PHP 8.2 oder neuer
- MySQL (oder MariaDB)
- [Composer](https://getcomposer.org/)
- Ein lokaler Webserver, dessen Document Root auf `web/` zeigt

## Lokal einrichten

```bash
composer install                  # legt .env aus .env.example.dev an, falls sie fehlt
```

In der `.env` die Datenbankzugänge (`CRAFT_DB_*`), `CRAFT_SECURITY_KEY`,
`CRAFT_APP_ID` und `PRIMARY_SITE_URL` eintragen. Vorlagen für die einzelnen
Umgebungen liegen in `.env.example.dev`, `.env.example.staging` und
`.env.example.production`.

Dann entweder eine neue Installation anlegen …

```bash
php craft setup
```

… oder eine vorhandene Datenbank einspielen und den Stand aus `config/project/` übernehmen:

```bash
php craft project-config/apply
```

Das Control Panel liegt unter `/admin`. Ein Frontend-Login gibt es nicht (`loginPath(false)`).

## Projektstruktur

| Pfad | Inhalt |
| --- | --- |
| `config/general.php` | Allgemeine Craft-Einstellungen |
| `config/project/` | Project Config: Sections, Felder, Entry Types, Volumes (wird versioniert) |
| `templates/_layout.twig` | Grundgerüst aller Seiten (lädt `stil.css` und `skript.js`) |
| `templates/werke/_entry.twig` | Detailseite eines Werks |
| `templates/index.twig` | Startseite – noch die Craft-Willkommensseite |
| `web/css/stil.css` | Gesamtes Styling |
| `web/js/skript.js` | Interaktion (Pin, Mobile-Umschaltung, Swipe) |
| `web/uploads/` | Hochgeladene Dateien (`bilder/`, `audio/`, `dokumente/`) |

## Datenmodell

**Section „Werke“** (Channel), Entry Type **Werk**.
URL-Schema: `werke/{inventarnummer}-{slug}`, Template: `werke/_entry.twig`.

Wichtige Felder (Handles):

- Kopf: `inventarnummer`, `jahr`, `title`, `unterueberschrift`
- Text: `werkbeschreibung` – Zeilenumbrüche werden zu Absätzen
- Medien: `bilder` (Assets, Volume „Bilder“)
- Daten: `kategorie` (Dropdown), `technik`, `chrominanz`, `material`, `dauer`,
  `erhaltungszustand`, `besitz`, `standort`, `auszeichnung`, `rechteverwertung`,
  `rechtenachweise`, `foerderung`, `dokumente`, `urband`
- `ausstellung` (Matrix, Entry Type **Ausstellungseintrag** mit `bezeichnung`,
  `ort`, `jahr_ausstellung`, `typ`)
- `werkquerverweis` (Verknüpfung zu anderen Werken)
- Nur sichtbar, wenn befüllt: `audio`, `speichermedium`, `mitwirkende`, `wettbewerb`

Bei `material`, `dokumente` und `mitwirkende` wird jede Zeile als eigene Zeile ausgegeben.

## Frontend

CSS-Klassen folgen dem BEM-Muster (`werk__…`, `daten__feld--…`).
Leere Felder erhalten `daten__feld--leer` und zeigen „–“.

**Desktop**
- Pfeile links/rechts blättern zum vorherigen/nächsten Werk (sortiert nach `inventarnummer`).
- Der Pin-Button (`.werk__pin`) heftet den Datenblock an (`is-pinned`).

**Mobil (bis 768 px)**
- Tippen auf das Bild zeigt die Datenkacheln (`zeige-daten`), erneutes Tippen wieder das Bild.
- Wischen nach links/rechts wechselt zum nächsten/vorherigen Werk.
- `skript.js` erkennt das Mobile-Layout daran, dass `.werk__mobil` per CSS `position: fixed` hat.
  Wird das im CSS geändert, funktioniert die Umschaltung nicht mehr.

> **Achtung:** Der Datenblock steht in `_entry.twig` zweimal – einmal in
> `.werk__medien` (Desktop) und einmal in `.werk__snap-daten` (Mobil).
> Änderungen an Feldern müssen in **beiden** Blöcken gemacht werden.

## Änderungen an Feldern und Sections

Struktur nur in der Entwicklungsumgebung ändern (`CRAFT_ALLOW_ADMIN_CHANGES=true`).
Craft schreibt die Änderungen nach `config/project/`. Diese Dateien committen
und auf Staging/Produktion mit `php craft project-config/apply` übernehmen.
Dort ist `CRAFT_ALLOW_ADMIN_CHANGES=false`.

## Nützliche Befehle

```bash
php craft project-config/apply    # Project Config einspielen
php craft clear-caches/all        # Caches leeren
php craft db/backup               # Datenbank-Backup nach storage/backups
```
