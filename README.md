# PCler – Entwicklung und Releases

Statische Website mit Azure Static Web Apps und GitHub Actions. Startseite `/`, STFC Command Center `/stfc/`, Captain’s Log `/stfc/logbook/` (ab v1.2.0).

## Release-Referenzen
- v1.0.0: `release/v1.0.0`, Commit `9a9476ad17e9f1462e07c0ed9ee4f3509333c1df`.
- v1.1.0: am 15.12.2026 erfolgreich deployt, `release/v1.1.0`, Commit `dc549536a832057a53585e6f0689d90ee8406cd8`.
- v1.2.0: Captain’s Log, am 15.12.2026 erfolgreich deployt, `release/v1.2.0`, Commit `160ee67ac6677da5aee37239aa848de79487fc0f`.

## Entwicklung
Siehe [AGENTS.md](AGENTS.md) für verbindliche Projektregeln, [CHANGELOG.md](CHANGELOG.md) für Änderungen und [ROADMAP.md](ROADMAP.md) für Planungen. Der vorhandene Azure-Workflow wird nicht verändert. Release-Branches bleiben unverändert; Commit-SHAs sind feste Referenzen.

## Fallback
Fehlerhafte Änderungen per Revert-Commit auf einem neuen Branch rückgängig machen, Pull Request erstellen, QSS prüfen, Freigabe einholen, mergen und PRD-Deployment kontrollieren. Bei mehreren Änderungen den letzten funktionierenden Stand anhand der Release-Referenz wiederherstellen, ohne main umzuschreiben. Kein automatischer Rollback.

## Captain’s Log
Ein Beitrag besteht aus einer eigenständigen HTML-Datei in `stfc/logbook/posts/` und einem Metadatensatz in `stfc/logbook/posts.json`. Eindeutiger Slug (ISO-Datum plus Stichwort), ISO-Datum, Titel, Kurzbeschreibung, Kategorien. Die Übersicht sortiert automatisch neueste zuerst, bietet Suche und lädt weitere Treffer portionsweise. Das Styling liegt zentral in `style.css`; `blog.js` verwaltet die Übersicht. Artikel-URLs nach Veröffentlichung stabil halten. Bei neuen Beiträgen auch die No-JS-Links in der Übersicht ergänzen (oder aktuell halten). Keine Software-Versionsänderung für rein redaktionelle Beiträge. Private Originale bleiben außerhalb des öffentlichen Repositorys.

Historischer Content-Import: Spielbezogene Details und Ingame-Zahlen möglichst originalgetreu übernehmen; keine vertraulichen Zugangsdaten oder internen Links. Softwareversion bleibt bei Content-Releases unverändert.

## Designbasis ab v1.3.0
`assets/site.css` enthält gemeinsame Layout-, Farb-, Navigations- und Fokusregeln; `stfc/logbook/style.css` ergänzt die goldenen Logbuch-Akzente. Die Vorschau im Command Center liest automatisch `posts.json` und fällt bei Fehlern auf den permanenten Logbuch-Link zurück. Piktogramme und Favicon sind lokale SVGs ohne CDN oder externe Bibliothek.
