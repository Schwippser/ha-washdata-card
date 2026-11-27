# HA WashData Card

[![Home Assistant Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-blue.svg)](https://www.home-assistant.io/integrations/marketplace/) ![version](https://img.shields.io/github/v/release/Schwippser/ha-washdata-card?include_prereleases&label=version&color=blue) ![status](https://img.shields.io/badge/status-beta-yellow)

<a href="https://www.buymeacoffee.com/tomreim0s" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-blue.png" alt="Buy Me a Coffee" style="height: 60px !important;width: 217px !important;" ></a>

Eine Statuskarte für **Waschmaschine und Trockner**, die die Sensoren der **WashData**-Integration nutzt (`custom:ha-washdata-card`, mit visuellem Editor). Sie zeigt Zustand, Programm und Phase, einen **Fortschrittsbalken** mit Prozent und Restzeit, optionale Bedienelemente, eine Programmübersicht und frei einstellbare Detailzeilen. Die Karte bringt kein eigenes Styling mit: Sie folgt deinem Home-Assistant-Theme, und die [HA Style Card](https://github.com/Schwippser/ha-style-card) gibt ihr jedes gewünschte Aussehen.

*[English version](README.md)*

## Installation

### MARKETPLACE (benutzerdefiniertes Repository)

[![Öffne deine Home-Assistant-Instanz und dieses Repository im Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Schwippser&repository=ha-washdata-card&category=plugin)

1. MARKETPLACE → ⋮ → **Benutzerdefinierte Repositories**
2. Repository: `https://github.com/Schwippser/ha-washdata-card`, Kategorie **Dashboard**
3. **HA WashData Card** installieren. Vorabversionen werden nur angeboten, wenn im Marketplace für das Repository „Beta-Versionen anzeigen“ aktiviert ist.
4. Browser neu laden (bei Bedarf Cache leeren).

### Manuell

1. `dist/ha-washdata-card.js` nach `/config/www/` kopieren
2. Einstellungen → Dashboards → ⋮ → **Ressourcen** → `/local/ha-washdata-card.js` als **JavaScript-Modul** hinzufügen

## Karte hinzufügen

Dashboard im Bearbeitungsmodus → **Karte hinzufügen** → **HA WashData Card**. Wähle den WashData-Zustandssensor deiner Maschine; die übrigen Entitäten (Programm, Phase, Fortschritt, ...) werden automatisch gefunden.

| Feld | Bedeutung |
|---|---|
| **Entität** | Der WashData-Zustandssensor der Maschine. |
| **Bedienelemente anzeigen** | Programmauswahl und die Tasten Pause, Fortsetzen, Zyklus beenden und Entladen bestätigen (nur, wenn sie zum aktuellen Zustand passen). |
| **Programmübersicht anzeigen** | Liste der gelernten Programme mit Anzahl, durchschnittlicher Dauer und Energie. |
| **Blinken** | Blinken, solange ein Zyklus läuft. |
| **Entitäten manuell zuordnen** | Programm, Restzeit, Fortschritt, Leistung, Phase und Programmauswahl, falls die automatische Erkennung sie nicht findet. |
| **Details** | Eine Gruppe je Detailzeile (Leistung, Restzeit, Gesamtdauer, Verstrichen, Phase, Zyklen, Gesamtenergie, Prognose-Energie, Letzter Zyklus, Energie letzter Zyklus, Kosten letzter Zyklus, Wartung, Empfehlungen): ausblenden, umbenennen, ausrichten oder den Wert aus einer anderen Entität nehmen. |

Der **Fortschrittsbalken** erscheint, solange ein Zyklus läuft und ein Fortschrittssensor vorhanden ist.

## YAML-Beispiel

```yaml
type: custom:ha-washdata-card
entity: sensor.waschmaschine_zustand
name: Waschmaschine
wd_show_controls: false
wd_show_profiles: false
wd_program: sensor.waschmaschine_programm
wd_phase: sensor.waschmaschine_aktuelle_phase
detail_builtin_settings:
  "1":
    hide: false
    align: center
```

## Styling

Die Karte ist bewusst schlicht. Setze sie in die [HA Style Card](https://github.com/Schwippser/ha-style-card), um Style, Hintergrund, Rahmen und Schatten zu bekommen.

## Sprachen

Englisch und Deutsch (folgt der Home-Assistant-Sprache; die deutschen Texte sind eingebaut).

## Lizenz

MIT
