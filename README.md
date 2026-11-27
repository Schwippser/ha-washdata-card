# HA WashData Card

[![Home Assistant Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-blue.svg)](https://www.home-assistant.io/integrations/marketplace/) ![version](https://img.shields.io/github/v/release/Schwippser/ha-washdata-card?include_prereleases&label=version&color=blue) ![status](https://img.shields.io/badge/status-beta-yellow)

<a href="https://www.buymeacoffee.com/tomreim0s" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-blue.png" alt="Buy Me a Coffee" style="height: 60px !important;width: 217px !important;" ></a>

A status card for **washers and dryers** that uses the sensors of the **WashData** integration (`custom:ha-washdata-card`, with a visual editor). It shows the state, program and phase, a **progress bar** with percent and remaining time, optional controls and a program overview, and freely configurable detail rows. The card has no styling of its own: it follows your Home Assistant theme, and the [HA Style Card](https://github.com/Schwippser/ha-style-card) gives it any look you like.

*[Deutsche Version](README.de.md)*

## Installation

### MARKETPLACE (custom repository)

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Schwippser&repository=ha-washdata-card&category=plugin)

1. MARKETPLACE → ⋮ → **Custom repositories**
2. Repository: `https://github.com/Schwippser/ha-washdata-card`, category **Dashboard**
3. Install **HA WashData Card**. Prereleases are only offered if "Show beta versions" is enabled for the repository in the Marketplace.
4. Reload the browser (clear cache if needed).

### Manual

1. Copy `dist/ha-washdata-card.js` to `/config/www/`
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/ha-washdata-card.js` as **JavaScript module**

## Add the card

Dashboard in edit mode → **Add card** → **HA WashData Card**. Choose the WashData state sensor of your machine; the other entities (program, phase, progress, ...) are found automatically.

| Field | Meaning |
|---|---|
| **Entity** | The WashData state sensor of the machine. |
| **Show controls** | Program selection and the buttons pause, resume, end cycle and confirm unloading (only shown when they fit the current state). |
| **Show program overview** | List of the learned programs with cycle count, average duration and energy. |
| **Blink** | Blinking while a cycle is running. |
| **Assign entities manually** | Program, remaining time, progress, power, phase and program selection, if the automatic detection does not find them. |
| **Details** | One group per detail row (power, remaining time, total duration, elapsed, phase, cycles, total energy, projected energy, last cycle, last cycle energy, last cycle cost, maintenance, recommendations): hide, rename, align or take the value from another entity. |

The **progress bar** appears while a cycle is running and a progress sensor is available.

## YAML example

```yaml
type: custom:ha-washdata-card
entity: sensor.washing_machine_state
name: Washing machine
wd_show_controls: false
wd_show_profiles: false
wd_program: sensor.washing_machine_program
wd_phase: sensor.washing_machine_phase
detail_builtin_settings:
  "1":
    hide: false
    align: center
```

## Styling

The card is plain on purpose. Put it into the [HA Style Card](https://github.com/Schwippser/ha-style-card) to get a style, background, border and shadows.

## Languages

English and German (follows the Home Assistant language; the German texts are built in).

## License

MIT
