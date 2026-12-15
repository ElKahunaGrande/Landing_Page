# PCler – Entwicklung und Releases

## Ausgangsstand
- Version 1.0.0: unveränderte Landingpage, Commit `9a9476ad17e9f1462e07c0ed9ee4f3509333c1df`.
- Sicherungsbranch: `release/v1.0.0` (nicht verändern).
- Version 1.1.0: erste STFC-Unterseite und Navigation; derzeit zur Prüfung, nicht automatisch als produktiv betrachten.

## Entwicklungsprozess
1. Änderungen in einem Feature-Branch auf Basis von main vornehmen.
2. Pull Request nach main erstellen. Der vorhandene Azure-Static-Web-Apps-Workflow soll eine Preview bereitstellen.
3. Preview prüfen: Startseite, STFC-Unterseite unter /stfc/, Rücknavigation, Kontakt- und SharePoint-Links, mobile Darstellung sowie Versionsangaben.
4. Erst nach Freigabe den Pull Request mergen. Erfolgreiches Deployment in GitHub Actions und die produktive Website kontrollieren.
5. Erfolgreich veröffentlichte Version anhand ihres Commit-SHA dokumentieren; optional einen Git-Tag setzen. Wenn kein Tag erstellt werden kann, einen unveränderten Release-Branch als Referenz verwenden.

## Versionierung
MAJOR.MINOR.PATCH: neue kompatible Funktionen erhöhen MINOR, Korrekturen PATCH, grundlegende inkompatible Änderungen MAJOR. Versionsnummer in beiden HTML-Footern gemeinsam aktualisieren. Release-Branches sind organisatorisch unveränderlich zu behandeln; der Commit-SHA ist die feste Referenz.

## Fallback
Bei einer fehlerhaften Veröffentlichung die Änderung per Revert-Commit auf einem neuen Branch rückgängig machen, Pull Request erstellen, prüfen und freigeben. Bei mehreren Änderungen den letzten funktionierenden Stand anhand der dokumentierten Commit-SHA wiederherstellen, ohne die Historie von main umzuschreiben. Azure soll nach Merge erneut automatisch deployen. Anschließend den Live-Stand prüfen. Ein automatischer Rollback ist nicht eingerichtet. Bei einem Fehler in der Deployment-Pipeline diese zuerst beheben.

## Umfang v1.1.0
- Neue statische STFC-Startseite und Navigation in beide Richtungen.
- Bestehendes Design, Kontaktformular und SharePoint-Verweis bleiben erhalten.
- Keine Accountdaten, kein Blog, keine FAQ, kein Eventkalender, keine externen Bibliotheken.
- Bestehender Azure-Workflow unverändert.
