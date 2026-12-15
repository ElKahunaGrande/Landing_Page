# Arbeitsregeln für KI-Assistenten

- Vor jeder Änderung README, AGENTS, CHANGELOG, ROADMAP und aktuellen main-Stand prüfen.
- Softwareänderungen nur in Feature-Branches; Pull Request nach main. Kein direkter Push auf main, kein Merge ohne ausdrückliche Produktivfreigabe. Freigegebenen Head-SHA vor Merge verifizieren.
- QSS-Deployment anhand GitHub Actions prüfen, Preview-URL aus Logs ermitteln und visuelle Abnahme einholen. Danach PRD-Deployment und tatsächliche Erreichbarkeit prüfen; fehlende Prüfungen offen benennen.
- Versionierung MAJOR.MINOR.PATCH. Versionsnummer auf Landingpage, STFC-Startseite und Blogübersicht bei Software-Releases gemeinsam aktualisieren. Statische Artikel bleiben ohne Softwareversion. Release-Branch und Commit-SHA sichern; Historie nicht umschreiben. Keine automatischen Rollbacks behaupten.
- Bestehendes Design, Navigation, Kontakt und SharePoint-Verweis erhalten. Keine neuen Abhängigkeiten ohne Grund.
- Content-Release: vor dem ersten Commit öffentliche Eignung und redaktionelle Freigabe des Beitrags prüfen. Keine privaten Ressourcenbestände, sensiblen PvP-/Verteidigungsdetails, Drittpersonen, internen Links, Zugangsdaten oder privaten Originaldokumente übernehmen. Inhalt nicht erfinden; redaktionelle Kürzungen kennzeichnen. Content-Branch und PR, QSS prüfen; ausdrückliche Freigabe vor Merge. Keine neue Softwareversion nur für einen Beitrag. HTML-Datei und posts.json samt No-JS-Links konsistent halten, Links und Duplikate prüfen.
- Öffentliche GitHub-Branches und Preview-URLs sind keine vertraulichen Entwurfsräume. Keine vertraulichen Inhalte committen. Keine personenbezogenen Daten oder privaten Inhalte veröffentlichen ohne Erlaubnis.
