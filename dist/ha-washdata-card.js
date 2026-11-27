/* HA WashData Card – neutrale Einzelkarte (ohne eigene Styles), erzeugt aus dem HA Ultimate Card Package (build_neutral_card.py). Nicht von Hand ändern. */
/* HA Ultimate Card Package – i18n core (English = source language, German translation embedded; other languages: ./translations/<lang>.json) */
(() => {
  if (globalThis.__UCP_WD_I18N) return;
  const stackUrl = () => { try { return (new Error().stack || "").match(/https?:\/\/[^\s)]+?ha-washdata-card[^\s):]*\.js[^\s):]*/)?.[0] ?? ""; } catch { return ""; } };
  const scriptUrl = (() => { try { return document.currentScript?.src || stackUrl(); } catch { return ""; } })();
  const base = scriptUrl ? scriptUrl.replace(/[?#].*$/, "").replace(/[^/]*$/, "") : "/local/ha-washdata-card/";
  const query = (scriptUrl.match(/\?[^#]*/) || [""])[0];
  const state = { dict: null, requested: undefined, cache: {}, listeners: new Set(), seen: new WeakSet() };
  const normalize = (value) => String(value || "en").toLowerCase().replace("_", "-");
  const EMBEDDED = {"de":{"Active":"Aktiv","Alignment":"Ausrichtung","Anti-crease":"Knitterschutz","Area":"Bereich","Assign entities manually (optional, otherwise automatic)":"Entitäten manuell zuordnen (optional, sonst automatisch)","Back":"Zurück","Background pulses green when finished":"Hintergrund pulsiert grünlich, wenn fertig","Bar":"Bar · Balken","Cancel":"Abbrechen","Canceled":"Abgebrochen","Center":"Mitte","Centered":"Zentriert","Climate":"Climate · Klima","Clock":"Clock · Uhr","Close":"Schließen","Color":"Farbe","Confirm unloading":"Entladen bestätigen","Covers and blinds":"Rollläden und Jalousien","Covers open":"Rollläden offen","Cycles":"Zyklen","Delayed start":"Startverzögerung","Detect automatically":"Automatisch erkennen","Doors":"Türen","Doors open":"Türen offen","Double":"Doppelt","Due":"Fällig","E":"O","ENE":"ONO","ESE":"OSO","Edit":"Bearbeiten","Elapsed":"Verstrichen","Ending":"Endet","Energy":"Energie","Energy Power Flow":"Energy Power Flow (Energiefluss)","Energy Values":"Energy Values · Energiewerte","Entities (one bar per entity)":"Entitäten (ein Balken pro Entität)","Entity":"Entität","Fan":"Lüfter","Fans":"Ventilatoren","Fans on":"Ventilatoren an","Finished":"Fertig","Force end of cycle":"Zyklusende erzwingen","Graph":"Graph · Verlauf","Grid":"Raster","Home":"Haus","Icon (optional, e.g. mdi:lightbulb)":"Symbol (optional, z. B. mdi:lightbulb)","Interrupted":"Unterbrochen","Lamps":"Lampen","Lamps on":"Lampen an","Last cycle":"Letzter Zyklus","Last cycle cost":"Kosten letzter Zyklus","Last cycle energy":"Energie letzter Zyklus","Layout":"Darstellung","Left":"Links","Light":"Light · Licht","List":"Liste","Locks":"Schlösser","Maintenance":"Wartung","Maximum value":"Maximalwert","Media players":"Mediaplayer","Mediaplayer":"Mediaplayer · Medienplayer","Minimal":"Minimal","Minimum value":"Minimalwert","Music":"Musik","NE":"NO","NNE":"NNO","Name":"Name","No area":"Kein Bereich","Off":"Aus","Override unit (optional)":"Einheit überschreiben (optional)","Pause cycle":"Pausieren","Paused":"Pausiert","Paused by user":"Vom Nutzer pausiert","Phase sensor":"Phasen-Sensor","Play":"Abspielen","Players active":"Wiedergabe aktiv","Please select an entity.":"Bitte eine Entität auswählen.","Popup":"Popup","Power":"Leistung","Power sensor":"Leistungs-Sensor","Program selection (select)":"Programmauswahl (select)","Program sensor":"Programm-Sensor","Progress sensor":"Fortschritt-Sensor","Projected energy":"Projizierte Energie","Ready":"Bereit","Recommendations":"Empfehlungen","Remaining":"Restzeit","Remaining ":"Restzeit ","Remaining time":"Restzeit","Remaining time sensor":"Restzeit-Sensor","Resume":"Fortsetzen","Right":"Rechts","Running":"Läuft","SE":"SO","SSE":"SSO","Select program":"Programm wählen","Show":"Anzeigen","Show controls":"Bedienelemente anzeigen","Show program overview":"Programmübersicht anzeigen","Size":"Größe","Starting":"Startet","State":"State · Zustand","Switch":"Switch · Schalter","Switches":"Schalter","Switches on":"Schalter an","Name (optional)":"Name (optional)","Title":"Titel","Title (optional)":"Titel (optional)","Total duration":"Gesamtdauer","Total energy":"Energie gesamt","Turn all off":"Alle ausschalten","Unavailable":"Nicht verfügbar","Unit":"Einheit","Unknown":"Unbekannt","Unloading":"Entladen","Unlocked":"Entriegelt","WashData · Washer/Dryer":"WashData · Waschmaschine/Trockner","Weather Warning":"Wetter-Warnung","Windows":"Fenster","Windows open":"Fenster offen","from":"ab","min.":"Min.","more":"weitere","pp":"%-Pkt.","BirdNET":"BirdNET","Last":"Zuletzt","Dial":"Rad","Period":"Zeitraum","The following {n} lamps are on:":"Es sind folgende {n} Lampen eingeschaltet:","The following lamp is on:":"Es ist folgende Lampe eingeschaltet:","The following {n} switches are on:":"Es sind folgende {n} Schalter eingeschaltet:","The following switch is on:":"Es ist folgender Schalter eingeschaltet:","The following {n} fans are on:":"Es sind folgende {n} Ventilatoren eingeschaltet:","The following fan is on:":"Es ist folgender Ventilator eingeschaltet:","The following {n} windows are open:":"Es sind folgende {n} Fenster geöffnet:","The following window is open:":"Es ist folgendes Fenster geöffnet:","The following {n} doors are open:":"Es sind folgende {n} Türen geöffnet:","The following door is open:":"Es ist folgende Tür geöffnet:","The following {n} covers are open:":"Es sind folgende {n} Rollläden und Jalousien geöffnet:","The following cover is open:":"Es ist folgender Rollladen geöffnet:","The following {n} locks are unlocked:":"Es sind folgende {n} Schlösser entsperrt:","The following lock is unlocked:":"Es ist folgendes Schloss entsperrt:","The following {n} media players are active:":"Es laufen folgende {n} Mediaplayer:","The following media player is active:":"Es läuft folgender Mediaplayer:","Updates":"Updates","Installing…":"Wird installiert …","{n} not available":"{n} nicht verfügbar","Show updates from":"Updates anzeigen von","Marketplace":"Marketplace","Supervisor":"Supervisor","Home Assistant Supervisor (apps)":"Home Assistant Supervisor (Apps)","Exclude update entities":"Update-Entitäten ausschließen","Show versions":"Versionen anzeigen","Also show up-to-date entries":"Auch aktuelle Einträge anzeigen","Supervisor color (optional)":"Farbe Supervisor (optional)","Marketplace color (optional)":"Farbe Marketplace (optional)","Installed":"Installiert","Latest":"Neu","Show list":"Liste anzeigen","Hide list":"Liste ausblenden","Sum":"Summe","Minimum":"Minimum","Maximum":"Maximum","Hour":"Stunde","Value":"Wert"}};
  const loadFile = (code) => state.cache[code] ??= EMBEDDED[code] ? Promise.resolve(EMBEDDED[code]) : fetch(`${base}translations/${code}.json${query}`, { cache: "no-cache" })
    .then((response) => response.ok ? response.json() : null).catch(() => null);
  async function load(lang) {
    for (const code of [...new Set([lang, lang.split("-")[0]])]) {
      if (code === "en") return null;
      const dict = await loadFile(code);
      if (dict && typeof dict === "object") return dict;
    }
    return null;
  }
  const t = (text) => {
    const dict = state.dict;
    return dict && typeof text === "string" && Object.hasOwn(dict, text) ? dict[text] : text;
  };
  const ATTRS = ["aria-label", "title", "placeholder", "aria-valuetext", "alt"];
  function translateDom(root) {
    const dict = state.dict;
    if (!dict || !root) return;
    const walker = document.createTreeWalker(root, 1 | 4);
    for (let node = walker.currentNode; node; node = walker.nextNode()) {
      if (node.nodeType === 3) {
        if (state.seen.has(node)) continue;
        const raw = node.nodeValue, text = raw.trim();
        if (text && Object.hasOwn(dict, text)) { state.seen.add(node); node.nodeValue = raw.replace(text, dict[text]); }
      } else if (node.nodeType === 1 && node.localName !== "style" && node.localName !== "script") {
        for (const name of ATTRS) {
          const value = node.getAttribute(name);
          if (value && Object.hasOwn(dict, value)) node.setAttribute(name, dict[value]);
        }
      }
    }
  }
  function walkSchema(value) {
    if (Array.isArray(value)) return value.map(walkSchema);
    if (!value || typeof value !== "object") return value;
    const out = {};
    for (const [key, item] of Object.entries(value)) {
      out[key] = (key === "title" || key === "label" || key === "description" || key === "helper") && typeof item === "string" ? t(item)
        : item && typeof item === "object" ? walkSchema(item) : item;
    }
    return out;
  }
  const refreshAll = () => {
    for (const ref of [...state.listeners]) {
      const el = ref.deref();
      if (!el) { state.listeners.delete(ref); continue; }
      try {
        if (!el.isConnected) continue;
        if ("_markup" in el) el._markup = null;
        (el._i18nRefresh ?? el._render)?.call(el);
        translateDom(el.shadowRoot ?? el);
      } catch { /* ignore */ }
    }
  };
  function setLang(raw) {
    const lang = normalize(raw);
    if (lang === state.requested) return;
    state.requested = lang;
    load(lang).then((dict) => {
      if (state.requested !== lang) return;
      const changed = (dict ?? null) !== state.dict;
      state.dict = dict;
      if (changed) refreshAll();
    });
  }
  const attached = new WeakSet();
  function attach(el) {
    if (attached.has(el)) return;
    attached.add(el);
    state.listeners.add(new WeakRef(el));
    const root = el.shadowRoot ?? el;
    new MutationObserver((records) => {
      if (!state.dict) return;
      for (const record of records) {
        if (record.type === "characterData") { const node = record.target; if (!state.seen.has(node)) { const text = node.nodeValue.trim(); if (text && Object.hasOwn(state.dict, text)) { state.seen.add(node); node.nodeValue = node.nodeValue.replace(text, state.dict[text]); } } }
        else for (const node of record.addedNodes) { if (node.nodeType === 1) translateDom(node); else if (node.nodeType === 3 && node.parentNode) translateDom(node.parentNode); }
      }
    }).observe(root, { childList: true, characterData: true, subtree: true });
    translateDom(root);
  }
  globalThis.__UCP_WD_I18N = { t, setLang, attach, schema: (schema) => state.dict ? walkSchema(schema) : schema, translateDom, base,
    label: (fn) => (...args) => t(fn(...args)) };
})();

/* Energy Values Card v1.0.0 bundled for HA Ultimate Card Package */

(() => {
const ucpT = (text) => globalThis.__UCP_WD_I18N.t(text);
const ucpTrSchema = (schema) => globalThis.__UCP_WD_I18N.schema(schema);
const ucpAttach = (el) => globalThis.__UCP_WD_I18N.attach(el);
const ucpSetLang = (hass) => globalThis.__UCP_WD_I18N.setLang(hass?.locale?.language || hass?.language);
/*
 * Neon Bar Card for Home Assistant
 *
 * Eine Lovelace-Card mit glühenden Balken:
 *   type: custom:neon-bar-card
 *   layout: horizontal | vertical      (Auswahlfeld im Editor)
 *   marquee: true                      (Laufschrift für zu lange Namen)
 *   show_knob: false                   (runden Knopf ausblenden)
 *   zero_center: true                  (Nullpunkt-Modus: negative und positive Werte, min < 0 < max;
 *                                       Schwellen gelten dann als Betrag, Farbe nach Abstand zur Null)
 *   follow_theme: true                 (Standard: Design aus dem HA-Theme)
 *
 * Mit follow_theme (Standard) übernimmt die Card Hintergrund, Rahmen, Radius,
 * Schatten, Schriftart, Schriftgrößen und Farben aus dem in Home Assistant
 * gewählten Theme (auch beim Wechsel zwischen hell und dunkel).
 * Mit follow_theme: false bleibt das dunkle Neon-Design erhalten.
 *
 * Aus Kompatibilitätsgründen bleiben custom:neon-hbar-card (horizontal) und
 * custom:neon-vbar-card (vertikal) als Kurzformen erhalten.
 * Keine Abhängigkeiten, kein Build-Schritt: reines JavaScript mit Shadow DOM.
 */

/* Farben des Neon-Designs (follow_theme: false) */

/* Rückfallwerte, falls das Theme eine Farbe nicht definiert (HA-Standardtheme) */

const nbClamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** Farbstufen aus normal / warning / critical (Werte + Hex-Farben). */

/* Kurzformen für bestehende Konfigurationen */

/* ---------- Visueller Editor ---------- */

const NB_LABELS = {
  title: "Title (optional)",
  
  entities: "Entities (one bar per entity)",
  min: "Minimum value",
  max: "Maximum value",
  
  unit: "Override unit (optional)",

};

window.customCards = window.customCards || [];

/* ---------- HA Ultimate Card Package ---------- */

const UCP_TAG = "ha-washdata-card";
const UCP_TYPE = "custom:" + UCP_TAG;
const UCP_EDITOR = UCP_TAG + "-editor";

const ucpText = (name) => ({ name, selector: { text: {} } });
const ucpBool = (name) => ({ name, selector: { boolean: {} } });

const ucpSelect = (name, options) => ({
  name, selector: { select: { mode: "dropdown",
    options: Object.entries(options).map(([value, label]) => ({ value, label })),
  } },
});
// ids: vom Editor aus den HA-Zuständen berechnete Liste der für den Kartentyp sinnvollen Entitäten (hat Vorrang vor der Domain-Liste)
const ucpEntity = (domains, multiple = false, ids) => ({
  name: multiple ? "entities" : "entity",
  required: true,
  selector: { entity: { multiple, ...(ids?.length ? { include_entities: ids } : domains ? { domain: domains } : {}) } },
});
const ucpDomain = (id) => id.split(".")[0];

// Welche Entitäten eine Karte als Hauptentität sinnvoll bedienen kann (ergänzt die Domain-Auswahl um Zustand und Attribute)

// Abspielmodi für play_media (enqueue); Music Assistant unterstützt alle vier

// Feature-Flags von MediaPlayerEntityFeature

// Cover bevorzugt über die HA-eigene Adresse (entity_picture_local): gleiche Herkunft, kein CORS, auch wenn die Original-Adresse
// (z. B. der Music-Assistant-Imageproxy auf Port 8095) im Browser nicht erreichbar ist
const ucpCover = (attrs) => typeof attrs?.entity_picture_local === "string" && attrs.entity_picture_local ? attrs.entity_picture_local : attrs?.entity_picture;

// Energy Power Flow: Editor-Felder (Entitäten und Listen)

// Aktive Entitäten: Gruppen (Zugehörigkeit, "aktiv"-Bedingung, Farbe, Schalten per Tipp)
const UCP_AL_GROUPS = {
  light: { label: "Lamps on", pick: "Lamps", ticker: "The following {n} lamps are on:", tickerOne: "The following lamp is on:", icon: "mdi:lightbulb", color: "#f5b942", toggle: true,
    member: (id) => ucpDomain(id) === "light", active: (s) => s.state === "on" },
  switch: { label: "Switches on", pick: "Switches", ticker: "The following {n} switches are on:", tickerOne: "The following switch is on:", icon: "mdi:toggle-switch", color: "#f5b942", toggle: true,
    member: (id) => ["switch", "input_boolean"].includes(ucpDomain(id)), active: (s) => s.state === "on" },
  fan: { label: "Fans on", pick: "Fans", ticker: "The following {n} fans are on:", tickerOne: "The following fan is on:", icon: "mdi:fan", color: "#3ba7d9", toggle: true,
    member: (id) => ucpDomain(id) === "fan", active: (s) => s.state === "on" },
  window: { label: "Windows open", pick: "Windows", ticker: "The following {n} windows are open:", tickerOne: "The following window is open:", icon: "mdi:window-open-variant", color: "#3b82d9",
    member: (id, s) => ucpDomain(id) === "binary_sensor" && ["window", "opening"].includes(s.attributes.device_class), active: (s) => s.state === "on" },
  door: { label: "Doors open", pick: "Doors", ticker: "The following {n} doors are open:", tickerOne: "The following door is open:", icon: "mdi:door-open", color: "#d9823b",
    member: (id, s) => ucpDomain(id) === "binary_sensor" && ["door", "garage_door"].includes(s.attributes.device_class), active: (s) => s.state === "on" },
  cover: { label: "Covers open", pick: "Covers and blinds", ticker: "The following {n} covers are open:", tickerOne: "The following cover is open:", icon: "mdi:window-shutter-open", color: "#8b7fd9",
    member: (id) => ucpDomain(id) === "cover", active: (s) => ["open", "opening"].includes(s.state) },
  lock: { label: "Unlocked", pick: "Locks", ticker: "The following {n} locks are unlocked:", tickerOne: "The following lock is unlocked:", icon: "mdi:lock-open-variant", color: "#d94f4f",
    member: (id) => ucpDomain(id) === "lock", active: (s) => s.state === "unlocked" },
  media: { label: "Players active", pick: "Media players", ticker: "The following {n} media players are active:", tickerOne: "The following media player is active:", icon: "mdi:play-circle", color: "#3fb68b",
    member: (id) => ucpDomain(id) === "media_player", active: (s) => s.state === "playing" },
};
// Quellen der Update-Karte: Schlüssel = Integration (Plattform der Entität in der Entitätsregistrierung)
const UCP_UPDATE_SOURCES = { marketplace: "Marketplace", hassio: "Home Assistant Supervisor (apps)" };
const UCP_CARDS = {

  washdata: {
    label: "WashData · Washer/Dryer",
    defaults: { wd_show_controls: true, wd_show_profiles: true, wd_blink: true },
    schema: () => [ucpEntity(["sensor"]), ucpText("icon"), ucpGrid(ucpBool("wd_show_controls"), ucpBool("wd_show_profiles")), ucpBool("wd_blink"),
      ucpGroup("Assign entities manually (optional, otherwise automatic)",
        ["wd_program", "wd_remaining", "wd_progress", "wd_power", "wd_phase", "wd_select"].map((name) => ({ name, selector: { entity: {} } })))],
  },
  
  updates: {
    label: "Updates",
    defaults: { up_show_versions: true, up_sources: ["marketplace"] },
    schema: () => [{ name: "up_sources", selector: { select: { multiple: true, mode: "dropdown", options: Object.entries(UCP_UPDATE_SOURCES).map(([value, label]) => ({ value, label })) } } },
      { name: "entities", selector: { entity: { multiple: true, domain: "update" } } },
      { name: "up_exclude", selector: { entity: { multiple: true, domain: "update" } } },
      ucpGrid(ucpBool("up_show_versions"), ucpBool("up_show_all")), ucpGrid(ucpText("up_color_supervisor"), ucpText("up_color_marketplace"))],
  },

};

const UCP_ALIGN = { left: "Left", center: "Centered", right: "Right" };
// Style-Presets der Karten; weitere Styles hier eintragen (Schlüssel = Wert von card_style, am Host als data-card-style gesetzt)
// Ohne Preset ("default") reagieren die Karten ausschließlich auf das aktive Home-Assistant-Theme; Preset-CSS steht in UCP_PRESETS.
// Öffentliche Namen (YAML) = Bezeichnung im Karteneditor in Kleinschreibung, mit Bindestrichen und ohne Klammern; intern bleiben die alten Schlüssel, die alten Namen werden weiter gelesen
const UCP_STYLE_PUBLIC = { neon_flow: "neon-flow", glassmorphism: "morph-glass", neumorphism: "morph-neo-light", neumorphism_dark: "morph-neo-dark", flat: "flat-dark-blue-orange", skeuomorph: "morph-metal" };
const UCP_TYPE_PUBLIC = { energy: "energy-values", "power-flow": "energy-power-flow", "active-list": "active-entities", "dwd-warnings": "weather-warning", pihole: "pi-hole", wrapper: "style-wrapper" };
const ucpReverse = (map) => Object.fromEntries(Object.entries(map).map(([key, value]) => [value, key]));
const UCP_STYLE_INTERNAL = ucpReverse(UCP_STYLE_PUBLIC), UCP_TYPE_INTERNAL = ucpReverse(UCP_TYPE_PUBLIC);
const ucpStyleId = (style) => UCP_STYLE_INTERNAL[style] ?? style;

const ucpTypeId = (type) => UCP_TYPE_INTERNAL[type] ?? type;

// Kartentypen, die das horizontale Layout (Name links, Inhalt rechts) unterstützen
// Tap-Actions: Karte, Icon, Name, State (Standard: toggle bei Light und Switch, sonst keine)
// Nach oben scrollen: alle scrollbaren Elemente oberhalb der Karte (auch über Shadow-DOM-Grenzen) sowie das Fenster
// Popup-Fuß: nur zeigen, was gebraucht wird. Datumsauswahl nur, wenn eine Karte im Popup der Energie-Datumsauswahl folgt; "Nach oben" nur, wenn das Popup scrollt.

// Fuß-Konfiguration auf das Nötige kürzen (Stacks/Layouts mit "cards" werden durchsucht); null = nichts übrig

// Bereich "Actions": Tap-, Double-Tap- und Hold-Actions (je Karte, Icon, Name, State)

// Gemeinsame Optionen im Bereich "Styling" (für alle Kartentypen)
// px-Felder im Styling-Bereich: reine Zahleneingabe (Textfeld) statt Zahlenfeld mit Mini-Pfeilen

// Karten ohne Zustandswert (Status): Schriftgröße/Farbe/„Status ausblenden“ wären wirkungslos

const ucpAlign = (value, fallback = "left") => Object.hasOwn(UCP_ALIGN, value) ? value : fallback;
const ucpGrid = (...schema) => ({ name: "", type: "grid", schema });
const ucpIconField = (name) => ({ name, selector: { icon: {} } });
const ucpGroup = (title, schema) => ({ name: "", type: "expandable", title, schema });

// Kopfzeilen des Editors (für alle Kartentypen gleich): Name | Icon, Name ausblenden | Icon ausblenden, Status ausblenden | Laufschrift

// Optionen, die im aufklappbaren Bereich "Styling" (Farben, Größen, Schriftgrößen) landen

const UCP_DETAIL_LABELS = {

  washdata: ["Power", "Remaining time", "Total duration", "Elapsed", "Phase", "Cycles", "Total energy", "Projected energy", "Last cycle", "Last cycle energy", "Last cycle cost", "Maintenance", "Recommendations"],
  
};
const ucpDetailName = (index) => "detail_builtin_" + index;
// Sortiert [token, eintrag]-Paare nach der gespeicherten Reihenfolge (detail_order); nicht gelistete Einträge folgen in Standardreihenfolge
const ucpSortDetails = (entries, order) => {
  const list = Array.isArray(order) ? order : [];
  const rank = (token) => { const at = list.indexOf(token); return at < 0 ? list.length : at; };
  return entries.map((entry, index) => [entry, index]).sort(([a, i], [b, j]) => rank(a[0]) - rank(b[0]) || i - j).map(([entry]) => entry);
};
function ucpDetailDate(value, timeZone) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  const date = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](.*))?$/.exec(text);
  const time = /^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/i.exec(date ? date[4] ?? "" : text);
  if ((!date && !time) || (date?.[4] != null && !time) || (time && Number(time[1]) > 23)) return null;
  const [, yyyy, mm, dd] = date ?? [];
  if (date) {
    const calendar = new Date(yyyy + "-" + mm + "-" + dd + "T00:00:00Z");
    if (!Number.isFinite(+calendar) || calendar.toISOString().slice(0, 10) !== text.slice(0, 10)) return null;
  }
  const parts = { year: yyyy, month: mm, day: dd, hour: time?.[1].padStart(2, "0"), minute: time?.[2], second: time?.[3] ?? "00" };
  if (date && time?.[4]) {
    const instant = new Date(text.replace(" ", "T"));
    if (!Number.isFinite(+instant)) return null;
    if (timeZone) {
      const formatter = new Intl.DateTimeFormat("de-DE", {timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"});
      for (const {type, value} of formatter.formatToParts(instant)) {
        if (Object.hasOwn(parts, type)) parts[type] = value;
      }
    }
  }
  return {kind: date && time ? "datetime" : date ? "date" : "time", ...parts};
}

// Winkel (0–360°) → Himmelsrichtung; Texte (z. B. "NW") bleiben unverändert
const UCP_COMPASS = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
function ucpCompass(value) {
  if (value == null || value === "" || typeof value === "boolean" || typeof value === "object") return null;
  const deg = Number(value);
  if (!Number.isFinite(deg)) return null;
  return ucpT(UCP_COMPASS[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16]);
}
// Einheit eines Attributs (alle Entitätsklassen): 1) "<attribut>_unit"  2) Einheit laut Attributname/Muster
// (Systemeinheiten aus hass.config.unit_system)  3) Min/Max/Step-Attribute erben die Einheit der Entität
const UCP_ATTR_UNIT_KEYS = { apparent_temperature: "temperature_unit", dew_point: "temperature_unit", templow: "temperature_unit",
  wind_gust_speed: "wind_speed_unit" };
const UCP_ATTR_FIXED = { humidity: "%", current_humidity: "%", target_humidity: "%", min_humidity: "%", max_humidity: "%", cloud_coverage: "%",
  battery_level: "%", battery: "%", precipitation_probability: "%", brightness_pct: "%", volume_level: "%", percentage: "%", position: "%",
  current_position: "%", tilt_position: "%", current_tilt_position: "%", color_temp_kelvin: "K", min_color_temp_kelvin: "K", max_color_temp_kelvin: "K",
  rssi: "dBm", signal_strength: "dBm", voltage: "V", current: "A", power: "W", energy: "kWh", frequency: "Hz", illuminance: "lx", uv_index: "",
  wind_bearing: "°", elevation: "°", azimuth: "°", latitude: "°", longitude: "°", gps_accuracy: "m", ozone: "µg/m³" };
const UCP_ATTR_PATTERNS = [
  [/(^|_)temperature(_|$)|^(temp|current_temp|target_temp\w*|min_temp|max_temp|temp_step|target_temperature_step)$/, "temperature"],
  [/(^|_)(wind_)?speed(_|$)/, "wind_speed"], [/(^|_)pressure(_|$)/, "pressure"], [/(^|_)(distance|altitude|visibility)(_|$)/, "length"],
  [/(_|^)(percent|percentage|pct)$/, "%"], [/_kwh$/, "kWh"], [/_wh$/, "Wh"], [/_(w|watt|watts)$/, "W"], [/_(v|volt|volts)$/, "V"],
  [/_(a|amp|amps)$/, "A"], [/_(seconds?|secs?)$/, "s"], [/_minutes?$/, "min"], [/_hours?$/, "h"], [/_days?$/, "d"], [/_(dbm)$/, "dBm"] ];
function ucpAttrUnit(hass, state, attribute, raw) {
  if (raw == null || raw === "" || typeof raw === "object" || typeof raw === "boolean" || !Number.isFinite(Number(raw))) return "";
  if (/(^|_)(bearing|direction)$/.test(String(attribute).toLowerCase()) && /wind|bearing/.test(String(attribute).toLowerCase())) return "";
  const attrs = state?.attributes || {};
  const u = hass?.config?.unit_system || {};
  const str = (v) => (typeof v === "string" ? v.trim() : "");
  const own = str(attrs[attribute + "_unit"]) || str(attrs[UCP_ATTR_UNIT_KEYS[attribute]]);
  if (own) return own;
  const key = String(attribute).toLowerCase();
  if (Object.hasOwn(UCP_ATTR_FIXED, key)) return UCP_ATTR_FIXED[key];
  if (/^(min|max|step|min_value|max_value|mean|median|last_period|last_changed_value)$/.test(key)) return str(attrs.unit_of_measurement);
  for (const [re, kind] of UCP_ATTR_PATTERNS) {
    if (!re.test(key)) continue;
    if (kind === "temperature") return str(attrs.temperature_unit) || str(u.temperature);
    if (kind === "wind_speed") return str(attrs.wind_speed_unit) || str(u.wind_speed);
    if (kind === "pressure") return str(attrs.pressure_unit) || str(u.pressure);
    if (kind === "length") return str(attrs.visibility_unit) || str(u.length);
    return kind;
  }
  return "";
}
function ucpFormatDetailDate(value, format, timeZone, language = "de") {
  if (typeof format !== "string" || !format.trim()) return undefined;
  const date = ucpDetailDate(value, timeZone);
  if (!date) return undefined;
  if (format === "dd.mm") format = "dd.mm.";
  const {kind, year, month, day, hour, minute, second} = date;
  const fields = {yyyy: year, yy: year?.slice(-2), dd: day, MM: month, hh: hour, min: minute, ss: kind === "date" ? undefined : second};
  let clock = kind === "time";
  let substituted = false;
  let missing = false;
  const formatted = format.replace(/\[[^\]]*\]|MMMM|mmmm|yyyy|yy|dd|MM|hh|min|mm|ss/g, (token) => {
    if (token.startsWith("[")) return token.slice(1, -1);
    if (token === "MMMM" || token === "mmmm") {
      clock = false;
      substituted = true;
      if (!month) {
        missing = true;
        return "";
      }
      const calendarDate = new Date(Date.UTC(2000, Number(month) - 1, 1));
      return new Intl.DateTimeFormat(language, {month: "long", timeZone: "UTC"}).format(calendarDate);
    }
    if (token === "hh" || token === "min" || token === "ss") clock = true;
    if (token === "dd" || token === "MM" || token === "yyyy" || token === "yy") clock = false;
    const part = token === "mm" ? (clock ? minute : month) : fields[token];
    substituted = true;
    missing ||= part == null;
    return part ?? "";
  });
  return substituted && !missing ? formatted : undefined;
}

// Temporarily expose only the verified statistics functions.

// Farbwert für alle Farbfelder: gültige CSS-Farbe, var(--…) oder Theme-Variable auch ohne var() ("primary-color", "--primary-color"); sonst ""
function ucpColorValue(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  if (/^var\(\s*--[\w-]+\s*(,[^;{}]*)?\)$/.test(text)) return text;
  if (globalThis.CSS?.supports?.("color", text)) return text;
  const name = text.match(/^(?:--)?([a-z][\w-]*)$/i);
  return name ? "var(--" + name[1] + ")" : "";
}
// Löst eine (ggf. Theme-)Farbe in [r, g, b] auf, z. B. für Home-Assistant-Dienste

// Gewählte Statistikfunktionen (graph_functions); alte Konfigurationen mit einzelner graph_function bleiben gültig

// Standard-Details, die ohne eigene Einstellung ausgeblendet sind (Wert steht schon an anderer Stelle der Karte)
// Farbauswahl der Light-Karte: fünf Farben (Konfiguration light_colors, Hex kommagetrennt); Lampen ohne Farbe nutzen fünf Farbtemperaturen

const UCP_DEFAULT_HIDDEN = {    washdata: [2, 3, 7, 9, 10, 12],  };

const UCP_LABELS = {

     up_sources: "Show updates from", up_exclude: "Exclude update entities", up_show_versions: "Show versions", up_show_all: "Also show up-to-date entries", up_color_supervisor: "Supervisor color (optional)", up_color_marketplace: "Marketplace color (optional)",         

  name: "Name (optional)", 

          title_icon: "Icon", 

  wd_blink: "Background pulses green when finished", wd_show_controls: "Show controls", wd_show_profiles: "Show program overview",
  wd_program: "Program sensor", wd_remaining: "Remaining time sensor", wd_progress: "Progress sensor",
  wd_power: "Power sensor", wd_phase: "Phase sensor", wd_select: "Program selection (select)",

  ...NB_LABELS,   entity: "Entity", icon: "Icon (optional, e.g. mdi:lightbulb)",

};

const ucpIsClock = (type) => (false);
const ucpType = () => "washdata";
const ucpId = (entity) => typeof entity === "string" ? entity : entity?.entity;

function ucpConfig(config) {
  const { title, ...settings } = config;
  const card_type = ucpType(ucpTypeId(config.card_type));
  if (settings.card_style != null) settings.card_style = ucpStyleId(settings.card_style);
  const name = config.name ?? title;
  const name_marquee = config.name_marquee ?? ((!!config.marquee));
  const horizontal = config.card_layout === "horizontal" && false;
  const toggleTap = ({});
  return { detail_align: horizontal ? "left" : "center", led_segments: 24, ...toggleTap,
    ...(({})),
    ...UCP_CARDS[card_type].defaults, ...settings, title_align: horizontal ? "left" : "center", // Das große Icon in der Mitte gibt es nicht mehr (Schalten über den Status-Text)
    hide_main_icon: true, name, name_marquee, type: UCP_TYPE, card_type };
}

class UltimateCardEditor extends HTMLElement {
  set hass(hass) {
    ucpSetLang(hass); ucpAttach(this);
    const first = !this._hass;
    this._hass = hass;
    if (this._form) this._form.hass = hass;
    if (first && this._config) this._render();
  }

  setConfig(config) {
    ucpAttach(this);
    this._config = ucpConfig(config);
    this._render();
  }

  _rows() { return UCP_DETAIL_LABELS[ucpType()] ?? []; }

  _render() {
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (field) => {
        const m = /^bd\d+_(.*)$/.exec(field.name);
        return m ? ucpT({ name: "Name", align: "Alignment", hide: "Hide", source: "Entity" }[m[1]]) : ucpT(UCP_LABELS[field.name] ?? field.name);
      };
      this._form.addEventListener("value-changed", (event) => {
        event.stopPropagation();
        this._change(event.detail.value);
      });
      this.append(this._form);
    }
    const c = this._config;
    const rows = this._rows().map((label, i) => ucpGroup(label, [
      ucpGrid(ucpText("bd" + i + "_name"), ucpSelect("bd" + i + "_align", UCP_ALIGN)),
      ucpGrid(ucpBool("bd" + i + "_hide"), { name: "bd" + i + "_source", selector: { entity: {} } })]));
    this._form.schema = ucpTrSchema([ucpGrid(ucpText("name"), ucpIconField("title_icon")), ...UCP_CARDS[ucpType()].schema(c, undefined, this._hass),
      ...(rows.length ? [ucpGroup("Details", rows)] : [])]);
    this._form.hass = this._hass;
    const data = { ...c };
    this._rows().forEach((label, i) => {
      const d = ucpBuiltinDetail(c, i);
      for (const k of ["name", "align", "hide", "source"]) if (d[k] != null) data["bd" + i + "_" + k] = d[k];
    });
    this._form.data = data;
  }

  _change(value) {
    if (!value) return;
    const next = { ...this._config };
    const fields = (schema) => schema.flatMap((field) => field.schema && !field.name ? fields(field.schema) : [field.name]);
    const builtins = { ...next.detail_builtin_settings };
    for (const name of fields(this._form.schema)) {
      const fieldValue = value[name];
      const m = /^bd(\d+)_(.*)$/.exec(name);
      if (m) {
        const old = ucpBuiltinDetail(this._config, Number(m[1]))[m[2]];
        if ((fieldValue ?? null) === (old ?? null) || (fieldValue === "" && old == null)) continue;
        const row = { ...builtins[m[1]] };
        if (fieldValue === undefined || fieldValue === null || fieldValue === "") row[m[2]] = null; else row[m[2]] = fieldValue;
        builtins[m[1]] = row;
        continue;
      }
      if (fieldValue === undefined || fieldValue === null || fieldValue === "") delete next[name];
      else next[name] = fieldValue;
    }
    if (Object.keys(builtins).length) next.detail_builtin_settings = builtins;
    this._config = ucpConfig(next);
    this._render();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
  }
}

// Eigene Styling-Werte (Hintergrund, Rahmen, Schatten) überschreiben Theme und Style-Preset; nur aktiv, wenn ein Wert gesetzt ist
const UCP_CUSTOM_CSS = `
  :host([data-c-bg]) ha-card { background-color: var(--c-bgc) !important; background-image: var(--c-bgi, none) !important; }
  :host([data-c-border]) ha-card { border: var(--c-bw, 1px) var(--c-bs, solid) var(--c-bc, var(--divider-color, currentColor)) !important; }
  :host([data-c-shadow]) ha-card { box-shadow: var(--c-shadow) !important; }
`;

// Hintergrund: Farbe oder Farbverlauf (linear-/radial-/conic-gradient, auch repeating)
const ucpBgValue = (value) => {
  const text = String(value ?? "").trim();
  if (/^(?:repeating-)?(?:linear|radial|conic)-gradient\(/i.test(text) && /^[^;"<>{}]+$/.test(text) && globalThis.CSS?.supports?.("background-image", text)) return text;
  return ucpColorValue(text);
};
// Statusfarben (an/aus) für Karte, Icon, Name und State

// Eigene Styling-Presets (pro HA-Benutzer gespeichert). Zurückgesetzt wird beim Style-Wechsel: Farben, Hintergrund, Rahmen, Schatten, Status-Farben

// Einfacher Dialog (an document.body): liefert { button, value } oder null bei Abbruch

// Statusfarben der Hülle (wrapper): Status-Entität (Standard: Entität der eingebetteten Karte), Hintergrund, Rahmen und Schatten je an/aus

// Status-Stil einer Zusatzinformation: Hintergrund/Schatten je nach an/aus der zugehörigen Entität
function ucpStatStyle(settings, type, state) {
  if (!state || !settings || !["color_on", "color_off", "bg_on", "bg_off", "shadow_on", "shadow_off"].some((k) => settings[k])) return "";
  const on = ucpIsOn(type, state), pick = (key) => String(settings[key + (on ? "_on" : "_off")] ?? "").trim();
  let out = "";
  let fg = ucpColorValue(pick("color"));
  if (fg) { if (/^var\(\s*--[\w-]+\s*\)$/.test(fg)) fg = fg.replace(/\)$/, ", var(--u-text))"); out += "--stat-fg:" + fg + ";"; }
  let bg = ucpBgValue(pick("bg"));
  if (bg) { if (/^var\(\s*--[\w-]+\s*\)$/.test(bg)) bg = bg.replace(/\)$/, ", transparent)"); out += "background:" + bg + ";"; }
  let sh = pick("shadow");
  if (sh) {
    sh = /^(?:--)?[a-z][\w-]*$/i.test(sh) ? "var(--" + sh.replace(/^--/, "") + ", none)" : /^var\(\s*--[\w-]+\s*\)$/.test(sh) ? sh.replace(/\)$/, ", none)") : sh;
    if (/^[^;"<>{}]+$/.test(sh) && (/^var\(/.test(sh) || globalThis.CSS?.supports?.("box-shadow", sh))) out += "box-shadow:" + sh + ";";
  }
  return out;
}
// "an" = Entität eingeschaltet/aktiv; Climate: heizt/kühlt, Mediaplayer: spielt, sonst alles außer aus/zu/inaktiv/nicht verfügbar
function ucpIsOn(type, state) {
  if (!state) return false;
  const v = String(state.state).toLowerCase();
  if (["unavailable", "unknown", "off", "closed", "idle", "standby", "paused", "locked", "not_home", "away", "false", "0", "none", "inactive", "stopped"].includes(v)) return false;
  {}
  {}
  return true;
}
// Schatten: Größe = Unschärfe in px (Versatz halb so groß), Winkel in Grad (0° = oben, 90° = rechts, 180° = unten), Deckkraft in %

// Setzt die CSS-Variablen am Host und liefert, welche Schalter-Attribute gesetzt werden sollen

// Vorhandenes DOM an neues Markup angleichen, statt es zu ersetzen: Elemente (und ihre CSS-Animationen) bleiben erhalten

const UCP_STYLE = /* css */ `
  ${UCP_CUSTOM_CSS}
  :host { display: block; height: 100%; --u-bg: var(--ha-card-background, var(--card-background-color)); --u-text: var(--primary-text-color); --u-muted: var(--secondary-text-color, var(--u-text)); --u-accent: var(--primary-color, var(--u-text)); --u-second: var(--accent-color, var(--u-accent)); --u-good: var(--success-color, var(--u-accent)); --u-warn: var(--warning-color, var(--u-second)); --u-error: var(--error-color, var(--u-warn)); --u-surface: color-mix(in srgb, var(--u-text) 6%, transparent); --u-edge: var(--divider-color, color-mix(in srgb, var(--u-text) 18%, transparent)); }
  .body { height: 100%; }
  h3 .title-label { display: inline-flex; flex-direction: column; align-items: center; gap: 4px; }
  h3 .title-icon { margin-inline-end: 0; }
  :host([data-layout="horizontal"]) ha-card { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; align-content: center; column-gap: 12px; }
  :host([data-layout="horizontal"]) ha-card > * { grid-column: 1 / -1; }
  :host([data-layout="horizontal"]) ha-card > h3 { grid-column: 1 / 3; margin: 0; text-align: start; }
  :host([data-layout="horizontal"]) ha-card > h3 + .center { grid-column: 3; }
  :host([data-layout="horizontal"]) h3 .title-label { flex-direction: row; gap: 8px; }
  :host([data-layout="horizontal"]) h3 .title-icon { margin-inline-end: 0; }
  :host([data-layout="horizontal"]) ha-card > h3 { display: flex; align-items: center; align-self: center; line-height: 1; min-height: var(--title-icon-size, 25px); }
  :host([data-layout="horizontal"]) h3 .title-label { align-items: center; line-height: 1; }
  :host([data-layout="horizontal"]) h3 .title-icon { display: inline-flex; align-items: center; line-height: 0; }
  :host([data-layout="horizontal"]) ha-card > h3 + .center { align-self: center; align-content: center; margin: 0; }
  ha-card { box-sizing: border-box; height: 100%; display: flex; flex-direction: column; justify-content: flex-start; padding: 15px; overflow: hidden; color: var(--u-text); background: var(--u-bg); border-radius: var(--ha-card-border-radius, 16px); box-shadow: var(--ha-card-box-shadow, none); font-family: var(--primary-font-family, inherit); }
  ha-card > .center { flex: 1 1 auto; align-content: center; }
  h3 { margin: 0 0 14px; font-weight: 500; overflow-wrap: anywhere; }
  .center { display: grid; justify-items: center; gap: 8px; text-align: center; min-width: 0; }
  .muted, .stat dt { color: var(--u-muted); }
  .value { font-weight: 650; font-variant-numeric: tabular-nums; line-height: 1.1; }
  .unit { color: var(--u-muted); }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 82px), 1fr)); gap: 8px; padding: 10px 0 0; margin: 12px 0 0; border-top: 1px solid var(--u-edge); }
  .clock-stats { grid-template-columns: minmax(0, 1fr); }
  ha-card.clock-with-cover { position: relative; isolation: isolate; }
  .clock-cover { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -1; opacity: .28; filter: blur(2px); pointer-events: none; mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent), linear-gradient(to bottom, transparent, black 14%, black 86%, transparent); mask-composite: intersect; }
  .stat { min-width: 0; overflow-wrap: anywhere; }
  .stat dt, .stat dd { margin: 0; }
  .stat dd { font-weight: 600; color: var(--stat-fg, inherit); }
  .stat[style*="--stat-fg"] dt, .stat[style*="--stat-fg"] dt ha-icon { color: var(--stat-fg); }
  .stat dt ha-icon { color: var(--title-icon-color, var(--u-accent)); --mdc-icon-size: 14px; margin-inline-end: 3px; }
  button, select { font: inherit; color: inherit; }
  button { cursor: pointer; background: var(--u-surface); border: 1px solid var(--u-edge); border-radius: 999px; }
  button:disabled, input:disabled { opacity: .45; cursor: default; }
  button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--u-accent); outline-offset: 3px; }
  button:hover:not(:disabled) { border-color: var(--u-accent); }
  .round { display: inline-grid; place-items: center; }
  .round { width: 36px; height: 36px; color: var(--title-icon-color, var(--u-accent)); }
  .controls { display: flex; justify-content: center; align-items: center; gap: 7px; flex-wrap: wrap; }
  .dial { width: min(100%, 220px); display: grid; grid-template: "dial" 1fr / minmax(0,1fr); }
  .dial > * { grid-area: dial; min-width: 0; }
  .dial svg { width: 100%; overflow: visible; }
  .clock { color: var(--u-accent); font-weight: 700; font-variant-numeric: tabular-nums; line-height: 1.05; }
  .range { width: 100%; min-width: 0; accent-color: var(--u-accent); margin: 0; }
  ha-card.wd-finished { animation: wd-pulse 2.4s ease-in-out infinite; }
  @keyframes wd-pulse { 0%, 100% { box-shadow: inset 0 0 0 999px transparent; } 50% { box-shadow: inset 0 0 0 999px color-mix(in srgb, var(--u-good, #3ecf6a) 22%, transparent); } }
  @media (prefers-reduced-motion: reduce) {
  ha-card.wd-finished { animation: none; }
  }
  .al { --al-c: var(--title-icon-color, var(--u-accent, #3ba7d9)); display: grid; gap: 14px; width: 100%; text-align: start; }
  .al-group { display: grid; gap: 2px; }
  .al-row { appearance: none; font: inherit; color: var(--u-text); cursor: pointer; text-align: start; }
  .al-row { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 2px; background: none; border: 0; border-top: 1px solid var(--u-edge, rgba(127,127,127,.25)); border-radius: 0; }
  .al-row ha-state-icon { --mdc-icon-size: 20px; color: var(--al-c); flex: none; }
  .al-name { font-size: var(--u-font-m, 14px); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .al-row:hover { filter: brightness(1.15); }
  .al-row:focus-visible { outline: 2px solid var(--al-c); outline-offset: 1px; }
  .al-all { appearance: none; margin-top: 10px; width: 100%; padding: 8px 12px; border-radius: 10px; font: inherit; cursor: pointer; color: var(--u-text); background: color-mix(in srgb, var(--al-c) 18%, transparent); border: 1px solid color-mix(in srgb, var(--al-c) 40%, transparent); }
  .al-pop { --al-c: var(--title-icon-color, var(--u-accent, #3ba7d9)); }
  .up { --up-c: var(--u-accent, var(--primary-color, #3b82d9)); display: grid; gap: 2px; }
  .up .up-stats { display: flex; justify-content: center; gap: 12px; margin: 0 0 10px; padding: 0; border-top: 0 !important; box-shadow: none !important; }
  .up .up-stats .stat { flex: 0 1 130px; min-width: 96px; }
  .up .up-toggle { display: flex; align-items: center; justify-content: center; width: 40px; height: 26px; margin: 0 auto 4px; padding: 0; background: none; border: 0; border-radius: 999px; color: var(--u-text); opacity: .75; }
  .up .up-toggle ha-icon { --mdc-icon-size: 24px; }
  .up .up-toggle:hover:not(:disabled) { opacity: 1; background: color-mix(in srgb, var(--u-text) 10%, transparent); }
  .up-row { font: inherit; color: var(--u-text); cursor: pointer; text-align: start; display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 2px; background: none; border: 0; border-top: 1px solid var(--u-edge, rgba(127,127,127,.25)); border-radius: 0; }
  .up-row ha-state-icon { --mdc-icon-size: 20px; color: var(--up-c); flex: none; }
  .up-row:hover { filter: brightness(1.15); }
  .up-row:focus-visible { outline: 2px solid var(--up-c); outline-offset: 1px; }
  .up-ok { opacity: .6; }
  .up-name { font-size: var(--u-font-m, 14px); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .up .up-vers { display: flex; flex: none; gap: 8px; margin: 0 0 0 auto; padding: 0; border-top: 0 !important; box-shadow: none !important; }
  .up .up-vers .stat { min-width: 72px; }
  .up-note { font-size: var(--u-font-s, 12px); opacity: .65; padding-top: 6px; }
  .wd { width: 100%; gap: 10px; }
  .wd-head { display: grid; justify-items: center; gap: 2px; }
  .wd-progress { width: 100%; display: grid; gap: 4px; }
  .wd-bar { width: 100%; height: 8px; border-radius: 6px; background: var(--u-edge); overflow: hidden; }
  .wd-bar span { display: block; height: 100%; width: var(--level); background: var(--u-accent); border-radius: 6px; transition: width .4s; }
  .wd-meta { display: flex; justify-content: space-between; gap: 8px; font-size: var(--u-font-s); }
  .wd-actions { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 7px; width: 100%; }
  .wd-select { min-width: 0; padding: 6px 8px; }
  .wd-btn { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; font-size: var(--u-font-s); }
  .wd-profiles { width: 100%; display: grid; gap: 3px; font-size: var(--u-font-s); text-align: start; border-top: 1px solid var(--u-edge); padding-top: 8px; }
  .wd-prof { display: flex; justify-content: space-between; gap: 10px; }
  .wd-prof span:last-child { color: var(--u-muted, inherit); text-align: end; }
  .light { width: 100%; }
  .range.vertical { writing-mode: vertical-lr; direction: rtl; width: 28px; height: 96px; }
  .progress { width: min(100%, 280px); height: 3px; border-radius: 4px; overflow: hidden; background: var(--u-edge); }
  .progress span { display: block; height: 100%; width: var(--level); background: var(--u-accent); }
  .round.sm { width: 30px; height: 30px; flex: none; }
  .round.on { color: var(--u-second); border-color: var(--u-second); }
  .mp-panel { box-sizing: border-box; width: min(92vw, 480px); max-height: 82vh; margin: auto; padding: 14px; gap: 8px; border: 1px solid var(--u-edge); border-radius: 16px; background: var(--card-background-color, #1c1c1c); color: var(--primary-text-color, var(--u-text)); overflow: hidden; }
  .mp-panel[open] { display: grid; grid-template-columns: minmax(0, 1fr); }
  :host([data-wrapper]), :host([data-cc]) { height: auto; }
  :host([data-cc]) ha-card { padding: 8px 10px; }
  .ucp-popup { max-width: 90vw; max-height: 85vh; }
  .ucp-popup[open] { grid-template-rows: auto minmax(0, 1fr); }
  .mp-panel-head .round { padding: 0; }
  .mp-panel-head .round ha-icon { display: grid; place-items: center; line-height: 0; }
  .mp-panel::backdrop { background: rgba(0, 0, 0, .55); }
  .mp-panel-head { display: flex; align-items: center; gap: 6px; }
  .mp-panel-title { flex: 1; min-width: 0; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .forecast { display: flex; justify-content: center; flex-wrap: wrap; gap: 2px; margin: 12px -8px 0; }
  .forecast > div { flex: 1 1 46px; min-width: 46px; padding: 5px 3px; border: 1px solid var(--u-edge); border-radius: 9px; display: grid; justify-items: center; gap: 3px; }
  .forecast > div > span { white-space: nowrap; }
  .forecast.fit { flex-wrap: nowrap; }
  .forecast.fit > div { flex: 1 1 0; min-width: 0; padding-inline: 1px; }
  .forecast ha-icon { --mdc-icon-size: var(--fc-icon, 19px); color: var(--fc-icon-color, var(--title-icon-color, var(--u-accent))); }
  .chart { display: block; width: 100%; height: 100%; grid-column: 2; }
  .chart .grid { stroke: var(--u-edge); }
  .status .value { overflow-wrap: anywhere; }
  .status .value { font-size: var(--state-font-size, inherit); }
  .state-btn { background: none; border: 0; border-radius: 0; padding: 0; margin: 0; color: inherit; font: inherit; text-align: inherit; }
  .state-btn, :host([data-card-style]) .state-btn { background: none !important; border: 0 !important; box-shadow: none !important; text-shadow: none; padding: 0; border-radius: 0; }
  select { border-radius: 8px; border: 1px solid var(--u-edge); background: var(--u-bg); padding: 4px; max-width: 100%; }
  :host { --u-font-m: var(--ha-font-size-m, var(--paper-font-body1_-_font-size, inherit)); --u-font-s: var(--ha-font-size-s, var(--u-font-m)); --u-font-l: var(--ha-font-size-l, var(--u-font-m)); --u-font-xl: var(--ha-font-size-xl, var(--u-font-l)); --u-font-xxl: var(--ha-font-size-2xl, var(--u-font-xl)); }
  ha-card { font-size: var(--u-font-m); }
  h3 { font-size: var(--title-font-size, var(--u-font-m)); text-align: var(--title-align, left); color: var(--title-color, inherit); }
  :host([data-state-size]) .state-btn .value { font-size: var(--state-font-size); }
  .value { font-size: var(--u-font-xl); }
  .unit, .muted { font-size: var(--u-font-s); }
  .stat dt { font-size: var(--clock-detail-font-size, var(--ha-ultimate-card-detail-title-font-size, var(--u-font-s))); }
  .stat dd { font-size: var(--clock-detail-font-size, var(--ha-ultimate-card-detail-info-font-size, var(--u-font-s))); }
  .stat { text-align: var(--detail-align, left); }
  .clock { font-size: var(--ha-ultimate-card-clock-font-size, var(--u-font-xxl)); }
  .forecast > div { font-size: var(--fc-font, var(--u-font-s)); }
  .dragging .dial-progress { transition: none; }
  .dial-progress.animated { transition: stroke-dasharray 160ms ease; }
  .title-label { display: inline-block; max-width: 100%; }
  .title-icon { display: inline-flex; vertical-align: middle; margin-inline-end: 5px; }
  .title-icon ha-icon, .title-icon ha-state-icon { --mdc-icon-size: var(--title-icon-size, 25px); color: var(--title-icon-color, var(--u-accent)); }
  .marquee-title { overflow: hidden; white-space: nowrap; min-width: 0; }
  .marquee-title .title-label { max-width: none; }
  .marquee-title.scrolling { text-align: start; }
  .marquee-title.scrolling .title-label { max-width: none; animation: ucp-marquee 5s ease-in-out infinite alternate; }
  @keyframes ucp-marquee { 0%, 15% { transform: translateX(0); } 85%, 100% { transform: translateX(var(--title-shift)); } }
  @media (prefers-reduced-motion: reduce) {
  .marquee-title.scrolling .title-label { animation: none; }
  .dial-progress.animated { transition: none; }
  }
  .feedback { margin: 8px 0 0; color: var(--u-error); font-size: var(--u-font-s); }
`;

const ucpEscape = (value) => String(value ?? "").replace(/[&<>"']/g, (char) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const ucpNum = (value) => value == null || String(value).trim() === "" || !Number.isFinite(Number(value))
  ? null : Number(value);

const ucpIcon = (name) => !name ? "" : '<ha-icon icon="' + ucpEscape(name) + '"></ha-icon>';
const ucpTitleIcon = (name) => {
  const icon = typeof name === "string" ? name.trim() : "";
  return icon ? '<ha-icon data-title-icon="' + ucpEscape(icon.includes(":") ? icon.replace(/\s*:\s*/, ":") : "mdi:" + icon) + '" aria-hidden="true"></ha-icon>' : "";
};
function ucpBindTitleIcons(container) {
  container.querySelectorAll?.("[data-title-icon]").forEach((element) => {
    const icon = element.dataset.titleIcon;
    element.setAttribute("icon", icon);
    if (customElements.get("ha-icon")) element.icon = icon;
    else customElements.whenDefined?.("ha-icon").then(() => { if (element.isConnected) element.icon = icon; });
  });
}

const ucpValue = (value, unit) => '<span class="value">' + ucpEscape(value ?? "—") +
  (unit ? ' <span class="unit">' + ucpEscape(unit) + '</span>' : "") + '</span>';

const ucpBuiltinDetail = (config, index) => ({
  name: config[ucpDetailName(index)],
  ...(UCP_DEFAULT_HIDDEN[config.card_type]?.includes(index) ? { hide: true } : {}),
  ...(({})),
  ...(({})),
  ...config.detail_builtin_settings?.[index],
});
const ucpDetailSetting = (config, settings, key) => {
  if (settings && Object.hasOwn(settings, key)) return settings[key];
  return { align: config.detail_align, hide_icon: config.hide_icons }[key];
};

// BirdNET: Artbilder und Artikel von Wikipedia (https), einmal geladen und im Browser gemerkt: Schlüssel -> { img, page }
const UCP_BN_IMG = new Map();
try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem("ucp-bn-img-v3") || "{}"))) if (v?.img) UCP_BN_IMG.set(k, v); } catch { /* ohne Speicher weiter */ }

class UltimateCardPackage extends HTMLElement {

  _unit(fallback) { return this._config.unit ?? fallback; }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `<style>${UCP_STYLE}</style><div class="body"></div>`;
    this._body = this.shadowRoot.querySelector(".body");
    this._body.addEventListener("click", (ev) => {
      const alRow = ev.target.closest?.("[data-al]");
      if (alRow) { this._alTap(alRow.dataset.al); return; }
      const alRoom = ev.target.closest?.("[data-al-room]");
      if (alRoom) this._alRoomPopup(alRoom.dataset.alRoom);
    });
  }

  static getConfigElement() { return document.createElement(UCP_EDITOR); }
  static getStubConfig() { return ucpConfig({}); }
  getCardSize() { return this._energyCard?.getCardSize?.() ?? this._wrapEl?.getCardSize?.() ?? this._bar?.getCardSize() ?? this._gridSize().rows; }
  // Standardgröße im Sections-View: [Spalten, Zeilen]; Zeilen sind bewusst knapp (Zeile = 56 px + 8 px Abstand) und per Drag änderbar
  _gridSize() {
    const c = this._config ?? {};
    const sizes = {       
         washdata: [12, 4],    updates: [12, 3],     };
    let [columns, rows] = sizes[c.card_type] ?? [6, 2];
    {}
    {}
    return { columns, rows };
  }
  getGridOptions() { return { columns: 12, rows: 4, min_columns: 3, min_rows: 1 }; }
  // Hintergrund/Rahmen/Schatten: Variablen am Host (erben in innere Karten), Schalter-Attribute auch an Balken-/Energie-Karte
  // Wirksame Farben: Statusfarbe (an/aus) hat Vorrang vor der normalen Farbe; Änderungen nur bei Statuswechsel neu anwenden

  get _state() { return this._hass?.states?.[this._config?.entity]; }
  get _attrs() { return this._state?.attributes ?? {}; }

  setConfig(config) {
    this._stopData();
    this._config = ucpConfig(config);
    this._nameResize?.disconnect();
    this._markup = this._forecast = null;
    this._render();
    this._startData();
  }

  set hass(hass) {
    ucpSetLang(hass); ucpAttach(this);
    if (this._hass?.connection !== hass?.connection) this._stopData();
    this._hass = hass;
    this._startData();
    this._render();
    this._bindStateIcons();
  }

  // Icon neben dem Namen: eigenes Icon, sonst das Icon der Entität (dynamisch, z. B. Batteriestand oder Wetterzustand)
  _titleIcon() {
    const c = this._config;
    if (c.hide_title_icon) return "";
    const type = c.card_type;
    const own = c.title_icon || (!c.hide_icons && false ? c.icon : "");
    if (own) return ucpTitleIcon(own);
    {}
    if (type === "updates") return ucpTitleIcon("mdi:package-up");
    const id = c.entity || ucpId(Array.isArray(c.entities) ? c.entities[0] : null);
    return id && this._hass?.states?.[id] ? '<ha-state-icon data-state-icon="' + ucpEscape(id) + '" aria-hidden="true"></ha-state-icon>' : "";
  }

  // Elemente mit eigener Funktion lösen keine Tap-Action aus

  // Aktion einer Zone (Icon, Name, State); ist dafür nichts gesetzt, gilt die Aktion der Karte (ausdrücklich "none" bleibt "none")

  // Einfach- und Doppeltippen (Doppeltippen nur wartend, wenn dafür eine Aktion gesetzt ist)

  // Aktion ausführen (zone: card | icon | name | state; kind: tap | double | hold)

  // Popup-Auslöser: öffnet das Popup beim Wechsel der Auslöser-Entität auf den Auslöser-Status (nicht beim Laden der Seite)

  // Popup: Abschnitt (Überschrift = Name) eines Popup-Dashboards als Dialog anzeigen.
  // Aufruf über die Aktion "Navigate" mit navigation_path "popup:<Abschnitt>" oder "popup:<Dashboard>::<Abschnitt>".
  // Einzelne Karte des Abschnitts: Zusatz "#<Nummer>" (1 = erste Karte nach der Überschrift) oder "#<Kartenname>" (name, title, heading oder entity der Karte).
  // Karte, die das aktuell geöffnete Popup besitzt, in dem diese Karte selbst liegt (verschachtelte Popups), sonst null

  _bindStateIcons(root = this._body) {
    root.querySelectorAll("[data-state-icon]").forEach((element) => {
      const state = this._hass?.states?.[element.dataset.stateIcon];
      if (!state) return;
      if (customElements.get("ha-state-icon")) {
        element.hass = this._hass;
        element.stateObj = state;
      } else if (state.attributes?.icon) {
        const icon = document.createElement("ha-icon");
        icon.setAttribute("icon", state.attributes.icon);
        icon.setAttribute("aria-hidden", "true");
        element.replaceWith(icon);
      }
    });
  }

  connectedCallback() { this._startData(); this._render(); }
  disconnectedCallback() { this._stopData(); }

  _number(value, digits = 1) {
    return value == null ? "—" : value.toLocaleString(this._hass?.locale?.language, { maximumFractionDigits: digits });
  }

  // Wert eines Attributs (mit Einheit, Datumsformat, Windrichtung als Himmelsrichtung)

  _stateText(state = this._state) {
    return state ? (this._hass?.formatEntityState?.(state) ?? state.state) : "—";
  }

  // Zusatzwerte mit Zeitraum (value_mode): Statistik im Zeitraum der Energie-Datumsauswahl (Änderung, Mittelwert, Minimum, Maximum)
  _detailRange() {
    const connection = this._hass?.connection;
    const custom = typeof this._config.collection_key === "string" ? this._config.collection_key.trim() : "";
    const panel = this._hass?.panelUrl || globalThis.location?.pathname.split("/")[1];
    const keys = custom ? [custom.startsWith("_") ? custom : "_" + custom] : panel ? ["_energy_" + panel, "_energy"] : ["_energy"];
    for (const key of keys) {
      const collection = connection?.[key];
      if (!collection || collection.start == null) continue;
      const start = +new Date(collection.start);
      const end = collection.end == null ? Date.now() : +new Date(collection.end);
      if (Number.isFinite(start) && Number.isFinite(end) && end > start) return { start, end, key: [key, start, end].join("/") };
    }
    const day = new Date(); day.setHours(0, 0, 0, 0);
    return { start: +day, end: +day + 86400000, key: "today/" + (+day) };
  }

  _detailPeriodSync() {
    const rows = (Array.isArray(this._config?.detail_entities) ? this._config.detail_entities : [])
      .filter((s) => s && typeof s === "object" && ucpId(s) && !s.attribute && ["change", "mean", "min", "max"].includes(s.value_mode));
    if (!rows.length || !this._hass?.callWS) {
      if (this._detailWatch) { clearInterval(this._detailWatch); this._detailWatch = null; }
      return;
    }
    if (!this._detailWatch) this._detailWatch = setInterval(() => this._detailPeriodSync(), 700);
    const range = this._detailRange();
    const now = Date.now();
    const sig = JSON.stringify([range.key, rows.map((s) => [ucpId(s), s.value_mode])]);
    if (this._detailSig === sig && (range.end <= now || now - this._detailAt < 60000)) return;
    this._detailSig = sig; this._detailAt = now;
    const token = this._detailToken = {};
    const span = range.end - range.start;
    this._hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: new Date(range.start).toISOString(), end_time: new Date(range.end).toISOString(),
      statistic_ids: [...new Set(rows.map(ucpId))],
      period: span <= 2 * 86400000 ? "hour" : span <= 40 * 86400000 ? "day" : "month",
      types: ["change", "mean", "min", "max"],
    }).then((stats) => {
      if (this._detailToken !== token) return;
      const out = {};
      for (const s of rows) {
        const values = (stats?.[ucpId(s)] ?? []).map((r) => r[s.value_mode]).filter((v) => typeof v === "number" && Number.isFinite(v));
        const sum = values.reduce((a, b) => a + b, 0);
        out[ucpId(s) + "|" + s.value_mode] = !values.length ? null : s.value_mode === "change" ? sum : s.value_mode === "mean" ? sum / values.length : s.value_mode === "min" ? Math.min(...values) : Math.max(...values);
      }
      this._detailVals = out;
      this._render();
    }).catch(() => { if (this._detailToken === token) { this._detailVals = {}; this._render(); } });
  }

  _stats(items = []) {
    const c = this._config;
    this._detailPeriodSync();
    const extra = (Array.isArray(c.detail_entities) ? c.detail_entities : []).map((settings) => {
      const id = ucpId(settings);
      const state = this._hass?.states?.[id];
      const attribute = typeof settings?.attribute === "string" ? settings.attribute.trim() : "";
      const attrs = state?.attributes;
      const raw = attribute && attrs && Object.hasOwn(attrs, attribute) ? attrs[attribute] : undefined;
      const mode = !attribute && ["change", "mean", "min", "max"].includes(settings?.value_mode) ? settings.value_mode : "";
      const periodValue = mode ? this._detailVals?.[id + "|" + mode] : undefined;
      const value = mode
        ? (periodValue === undefined ? "…" : periodValue === null ? "—" : [periodValue.toLocaleString(this._hass?.locale?.language, { maximumFractionDigits: 2 }), state?.attributes?.unit_of_measurement].filter(Boolean).join(" "))
        : attribute
        ? ucpFormatDetailDate(raw, settings?.date_format, this._hass?.config?.time_zone, this._hass?.language) ??
           (/^wind_(bearing|direction)$/i.test(attribute) ? ucpCompass(raw) : null) ??
          (raw == null ? "—" : typeof raw === "object" ? JSON.stringify(raw) : [String(raw), ucpAttrUnit(this._hass, state, attribute, raw)].filter(Boolean).join(" "))
        : state ? this._stateText(state) : "—";
      return [state?.attributes?.friendly_name || id, value,
        state?.attributes?.icon || "mdi:chart-box-outline", settings, state, id.split(".")[0] === "media_player" ? "mediaplayer" : id.split(".")[0]];
    }).map((entry, index) => ["e" + index, entry]);
    const builtins = items.map(([label, value, icon]) => {
      const index = (UCP_DETAIL_LABELS[c.card_type] ?? []).indexOf(label);
      const settings = ucpBuiltinDetail(c, index);
      const source = this._hass?.states?.[settings.source];
      const display = source && !["unknown", "unavailable"].includes(source.state) ? this._stateText(source) : value;
      return ["b" + index, [label, display, icon, settings, source ?? this._state, c.card_type]];
    });
    const stats = ucpSortDetails([...builtins, ...extra], c.detail_order).map(([, entry]) => entry).filter(([label, value, , settings]) => label && value != null && value !== "" && settings?.hide !== true);
    if (!stats.length) return "";
    const detailFontSize = ucpIsClock(c.card_type) ? ucpNum(c.clock_detail_font_size) : null;
    const fontStyle = detailFontSize > 0 ? ` style="--clock-detail-font-size:${detailFontSize}px"` : "";
    return `<dl class="stats${ucpIsClock(c.card_type) ? " clock-stats" : ""}"${fontStyle}>${stats.map(([label, value, icon, settings, statState, statType]) => {
      const setting = (key) => ucpDetailSetting(c, settings, key);
      const styles = "--detail-align:" + ucpAlign(setting("align")) + ";" + ucpStatStyle(settings, statType, statState);
      const symbol = setting("hide_icon") ? "" : ucpTitleIcon(setting("icon") || icon);
      return `<div class="stat" style="${styles}">${symbol || !setting("hide_name") ? `<dt>${symbol}${setting("hide_name") ? "" : ucpEscape(setting("name") || label)}</dt>` : ""}<dd>${ucpEscape(value)}</dd></div>`;
    }).join("")}</dl>`;
  }

  _render() {
    const c = this._config;
    if (!c) return;
    const type = c.card_type;
    {}
    this.toggleAttribute("data-wrapper", false);
    this.toggleAttribute("data-cc", false);
    {}
    const isList = (false);
    const missing = (!ucpIsClock(type) && true && true && type !== "updates" && !c.entity);
    {}
    {}
    const render = {

        washdata: this._washdata,    updates: this._updates,   
    };
    const musicClock = false;
    const alMin = false;
    const title = ((c.name || ((String(this._attrs.friendly_name ?? "").replace(/\s+(Zustand|State|Status)$/i, ""))))) || ucpT(UCP_CARDS[type].label.split(" · ").at(-1));
    const content = missing ? `<div class="muted">${("Please select an entity.")}</div>`
      : ((render[type])).call(this);
    const ccView = false;
    const titleIcon = (this._titleIcon());
    const cover = ucpIsClock(type) ? this._clockCover() : "";
    const paletteImage = ("");
    const classes = [c.hide_state && "hide-state", false, false, (c.wd_blink !== false) && this._state?.state === "finished" && "wd-finished", cover && "clock-with-cover", false, false].filter(Boolean).join(" ");
    const titleText = c.hide_title || false || false ? "" : (title);
    const markup = `<ha-card${classes ? ` class="${classes}"` : ""} style="--title-align:${ucpAlign((c.title_align))}${Number(c.state_font_size) > 0 ? `;--state-font-size:${Number(c.state_font_size)}px` : ""}">${cover}${paletteImage}${titleText || titleIcon ? `<h3 class="${c.name_marquee ? "marquee-title" : ""}"><span class="title-label">${titleIcon ? `<span class="title-icon">${titleIcon}</span>` : ""}${ucpEscape(titleText)}</span></h3>` : ""}${content}${this._feedback ? `<p class="feedback" role="status">${ucpEscape(this._feedback)}</p>` : ""}</ha-card>`;
    const active = this.shadowRoot.activeElement;
    if (markup === this._markup || this._drag || active?.matches("input:active")) return;
    {}
    {}
    const bnCaret = active?.hasAttribute?.("data-bn-q") ? active.selectionStart : null;
    const restoreDialFocus = active?.dataset.dial && active.matches(":focus-visible");
    const previousProgress = this._body.querySelector?.(".dial-progress")?.getAttribute("stroke-dasharray");
    this._body.innerHTML = markup;
    {}
    ucpBindTitleIcons(this._body);
    this._bindStateIcons();
    this._markup = markup;
    {}
    const progress = this._body.querySelector?.(".dial-progress.animated");
    const targetProgress = progress?.getAttribute("stroke-dasharray");
    if (previousProgress && targetProgress && previousProgress !== targetProgress && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progress.style.strokeDasharray = previousProgress;
      progress.getBoundingClientRect();
      requestAnimationFrame(() => { progress.style.strokeDasharray = targetProgress; });
    }
    this._watchName(this._body.querySelector(".marquee-title"));
    {}
    {}
    {}
    {}

    if (bnCaret != null) { const q = this._body.querySelector("[data-bn-q]"); q?.focus({ preventScroll: true }); q?.setSelectionRange?.(bnCaret, bnCaret); }
    if (restoreDialFocus) this._body.querySelector("[data-dial]")?.focus({ preventScroll: true });
    if (active?.dataset.action) [...this._body.querySelectorAll("[data-action]")]
      .find((field) => field.dataset.action === active.dataset.action && field.dataset.value === active.dataset.value)
      ?.focus({ preventScroll: true });
  }

  // DWD: Laufschrift für zu breite Zeilen (vertikales Layout) und Popover für aufgeklappte Beschreibungen

  _watchName(heading) {
    this._nameResize?.disconnect();
    if (!heading?.firstElementChild) return;
    const label = heading.firstElementChild;
    this._nameResize ??= new ResizeObserver((entries) => {
      const current = entries[0].target;
      const text = current.classList.contains("title-label") ? current : current.firstElementChild;
      const box = text.parentElement;
      const overflow = Math.ceil(text.getBoundingClientRect().width - box.clientWidth);
      box.classList.toggle("scrolling", overflow > 1);
      if (overflow > 1) box.style.setProperty("--title-shift", -overflow + "px");
    });
    this._nameResize.observe(heading);
    this._nameResize.observe(label);
  }

  // Style-Hülle: bettet eine beliebige Karte (Home Assistant oder Custom) in unseren Rahmen ein; die innere Karte wird transparent, Farben kommen aus dem gewählten Style

  // Innenabstand der eingebetteten Home-Assistant-Karte (.card-content) verringern; die Karte zeichnet ihren Inhalt neu, daher als Stylesheet in ihrer Shadow-DOM

  _clockMusic() {
    const id = this._config.clock_media_player;
    if (typeof id !== "string" || !id.startsWith("media_player.")) return null;
    const player = this._hass?.states?.[id];
    if (player?.state !== "playing") return null;
    const a = player.attributes ?? {};
    const type = String(a.media_content_type ?? "").toLowerCase();
    const music = ["music", "audio", "song", "track", "album", "playlist", "artist", "radio"].includes(type)
      || (!type && Boolean(a.media_artist || a.media_album_name));
    return music || (false) ? a : null;
  }

  _clockCover(paletteOnly = false) {
    if (!paletteOnly && !this._config.clock_show_media_cover) return "";
    const image = ucpCover(this._clockMusic());
    if (typeof image !== "string" || !/^(?:\/(?![\\/])|https?:\/\/)/i.test(image)) return "";
    return `<img class="clock-cover" data-music-palette${paletteOnly ? " hidden" : ""} src="${ucpEscape(image)}" alt="" aria-hidden="true">`;
  }

  _available() {
    return !!this._state && !["unknown", "unavailable"].includes(this._state.state);
  }

  // WashData: zugehörige Entitäten werden über den Gerätenamen (friendly_name-Präfix) und die Rollenbezeichnung gefunden
  _wd() {
    const c = this._config;
    const states = this._hass?.states ?? {};
    const key = [c.entity, Object.keys(states).length, ["wd_program", "wd_remaining", "wd_progress", "wd_power", "wd_phase", "wd_select"].map((k) => c[k] || "").join("|")].join("#");
    if (this._wdCache?.key === key) return this._wdCache.map;
    const main = states[c.entity];
    const roles = {
      state: ["sensor", /^(zustand|state)$/], program: ["sensor", /^(programm|program)$/],
      remaining: ["sensor", /^(verbleibende zeit|time remaining)$/], total: ["sensor", /^(gesamtdauer|total duration)$/],
      elapsed: ["sensor", /^(verstrichene zeit|elapsed time)$/], progress: ["sensor", /^(fortschritt|progress)$/],
      phase: ["sensor", /^(aktuelle phase|current phase)$/], power: ["sensor", /^(aktuelle leistung|current power)$/],
      cycles: ["sensor", /^(zyklusanzahl|cycle count)$/], energyTotal: ["sensor", /^(energie gesamt|energy total)$/],
      lastDuration: ["sensor", /^(dauer des letzten zyklus|last cycle duration)$/], lastEnergy: ["sensor", /^(energie des letzten zyklus|last cycle energy)$/],
      lastCost: ["sensor", /^(kosten des letzten zyklus|last cycle cost)$/], suggestions: ["sensor", /^(empfohlene einstellungen|suggested settings)/],
      running: ["binary_sensor", /^(läuft|running)$/], maintenance: ["binary_sensor", /^(wartung fällig|maintenance due)$/],
      select: ["select", /^(zyklusprogramm|cycle program)$/],
      pause: ["button", /(pausieren|pause cycle)$/], resume: ["button", /(fortsetzen|resume cycle)$/],
      end: ["button", /(zyklusende erzwingen|force end cycle)$/], unload: ["button", /(entladen|unloaded|geleert)/],
    };
    const map = { profiles: [] };
    const name = String(main?.attributes?.friendly_name ?? "").replace(/\s+/g, " ").trim().toLowerCase();
    const prefix = name.replace(/\s+(zustand|state)$/, "");
    if (main) map.state = c.entity;
    const best = {};
    if (prefix) for (const [id, state] of Object.entries(states)) {
      const friendly = String(state.attributes?.friendly_name ?? "").replace(/\s+/g, " ").trim().toLowerCase();
      if (!friendly.startsWith(prefix + " ")) continue;
      const tail = friendly.slice(prefix.length + 1);
      const domain = ucpDomain(id);
      const profile = domain === "sensor" && tail.match(/^(?:profil|profile)\s+(.+?)\s+(?:anzahl|count)$/);
      if (profile) { map.profiles.push({ id, label: state.attributes.friendly_name.replace(/\s+/g, " ").slice(prefix.length + 1).replace(/^(profil|profile)\s+/i, "").replace(/\s+(anzahl|count)$/i, "") }); continue; }
      for (const [role, [roleDomain, pattern]] of Object.entries(roles)) {
        if (role === "state" || domain !== roleDomain || !pattern.test(tail)) continue;
        const score = (state.attributes.unit_of_measurement ? 1 : 0) + (role === "energyTotal" && state.attributes.state_class === "total_increasing" ? 2 : 0);
        if (!(role in best) || score > best[role]) { best[role] = score; map[role] = id; }
      }
    }
    for (const [role, option] of [["program", "wd_program"], ["remaining", "wd_remaining"], ["progress", "wd_progress"], ["power", "wd_power"], ["phase", "wd_phase"], ["select", "wd_select"]]) {
      if (c[option] && states[c[option]]) map[role] = c[option];
    }
    map.profiles.sort((a, b) => (ucpNum(states[b.id]?.state) ?? 0) - (ucpNum(states[a.id]?.state) ?? 0));
    this._wdCache = { key, map };
    return map;
  }

  _wdMinutes(value) {
    if (value == null || !Number.isFinite(value)) return null;
    const total = Math.max(0, Math.round(value));
    return total >= 60 ? `${Math.floor(total / 60)} h ${String(total % 60).padStart(2, "0")} ${ucpT("min.")}` : `${total} ${ucpT("min.")}`;
  }

  _washdata() {
    const c = this._config;
    const map = this._wd();
    const states = this._hass?.states ?? {};
    const st = (role) => states[map[role]];
    const live = (role) => { const s = st(role); return s && !["unknown", "unavailable", ""].includes(s.state) ? s : null; };
    const num = (role) => ucpNum(live(role)?.state);
    const names = { off: "Off", idle: "Ready", starting: "Starting", running: "Running", paused: "Paused", user_paused: "Paused by user",
      ending: "Ending", finished: "Finished", anti_wrinkle: "Anti-crease", interrupted: "Interrupted", force_stopped: "Canceled",
      clean: "Unloading", delay_wait: "Delayed start", unknown: "Unknown" };
    const raw = this._state?.state ?? "unknown";
    const available = this._available();
    const text = raw in names ? names[raw] : this._stateText();
    const active = ["starting", "running", "paused", "user_paused", "ending", "interrupted"].includes(raw);
    const program = live("program")?.state;
    const guess = this._attrs.current_program_guess;
    const programText = [program, guess].find((value) => value && !["off", "none", "unknown", "unavailable"].includes(String(value).toLowerCase()));
    const phase = live("phase")?.state;
    const sub = raw === "paused" ? this._attrs.sub_state : null;
    const subtitle = [programText, phase && phase !== "unknown" ? phase : null, sub && !["Off", "off"].includes(sub) ? sub : null].filter(Boolean).join(" · ");
    const progress = num("progress");
    const remaining = num("remaining");
    const level = progress == null ? 0 : nbClamp(progress, 0, 100);
    const bar = (active || level > 0) && progress != null
      ? `<div class="wd-progress"><div class="wd-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(level)}"><span style="--level:${level}%"></span></div>
        <div class="wd-meta"><span>${ucpEscape(this._number(level, 0))} %</span><span>${remaining != null ? ucpEscape(ucpT("Remaining") + " " + this._wdMinutes(remaining)) : ""}</span></div></div>` : "";
    // Bedienelemente: nur vorhandene Entitäten, passend zum Zustand
    let actions = "";
    if (c.wd_show_controls !== false) {
      const select = st("select");
      const options = Array.isArray(select?.attributes?.options) ? select.attributes.options : [];
      const optionText = (option) => option === "auto_detect" ? "Detect automatically" : option;
      const selectMarkup = options.length
        ? `<select class="wd-select" data-action="wd-program" aria-label="Select program"${select.state === "unavailable" ? " disabled" : ""}>${options.map((option) =>
          `<option value="${ucpEscape(option)}"${option === select.state ? " selected" : ""}>${ucpEscape(optionText(option))}</option>`).join("")}</select>` : "";
      const press = (role, label, icon) => map[role] && states[map[role]]?.state !== "unavailable"
        ? `<button type="button" class="wd-btn" data-action="wd-press" data-value="${role}" title="${label}">${ucpIcon(icon)}<span>${label}</span></button>` : "";
      const buttons = [
        raw === "running" ? press("pause", "Pause cycle", "mdi:pause") : "",
        ["paused", "user_paused"].includes(raw) ? press("resume", "Resume", "mdi:play") : "",
        raw === "clean" ? press("unload", "Confirm unloading", "mdi:check") : "",
        active || raw === "ending" ? press("end", "Force end of cycle", "mdi:stop-circle-outline") : "",
      ].join("");
      if (selectMarkup || buttons) actions = `<div class="wd-actions">${selectMarkup}${buttons}</div>`;
    }
    // Programmübersicht aus den Profil-Sensoren
    let profiles = "";
    if (c.wd_show_profiles !== false && map.profiles.length) {
      profiles = `<div class="wd-profiles">${map.profiles.map(({ id, label }) => {
        const s = states[id];
        const a = s?.attributes ?? {};
        const parts = [`${ucpEscape(s?.state ?? "—")}×`, a.average_length_min != null ? "Ø " + ucpEscape(this._wdMinutes(Number(a.average_length_min))) : "",
          a.average_consumption_kwh != null ? "Ø " + ucpEscape(this._number(Number(a.average_consumption_kwh), 2)) + " kWh" : ""].filter(Boolean);
        return `<div class="wd-prof"><span>${ucpEscape(label)}</span><span>${parts.join(" · ")}</span></div>`;
      }).join("")}</div>`;
    }
    const withUnit = (role, digits, fallback = "") => { const s = live(role); const v = ucpNum(s?.state); return v == null ? null : `${this._number(v, digits)} ${s.attributes.unit_of_measurement ?? fallback}`.trim(); };
    const seconds = num("elapsed");
    const lastDuration = num("lastDuration");
    const lastEnergy = num("lastEnergy");
    const lastCost = live("lastCost");
    const due = states[map.maintenance]?.state === "on"
      ? (Array.isArray(states[map.maintenance].attributes.due_tasks) ? states[map.maintenance].attributes.due_tasks.map((task) => task?.name ?? task?.id) : states[map.maintenance].attributes.due_task_ids ?? []).filter(Boolean).join(", ") || "Due" : null;
    const suggestions = ucpNum(st("suggestions")?.state);
    const stats = this._stats([
      ["Power", withUnit("power", 1, "W"), "mdi:flash"],
      ["Remaining time", this._wdMinutes(remaining), "mdi:timer-sand"],
      ["Total duration", this._wdMinutes(num("total")), "mdi:timer-check-outline"],
      ["Elapsed", seconds == null ? null : this._wdMinutes(seconds / 60), "mdi:timer-outline"],
      ["Phase", phase && phase !== "unknown" ? phase : null, "mdi:water-sync"],
      ["Cycles", num("cycles") == null ? null : this._number(num("cycles"), 0), "mdi:counter"],
      ["Total energy", withUnit("energyTotal", 2, "kWh"), "mdi:lightning-bolt"],
      ["Projected energy", st("progress")?.attributes?.projected_energy_kwh == null ? null : `${this._number(Number(st("progress").attributes.projected_energy_kwh), 2)} kWh`, "mdi:lightning-bolt-outline"],
      ["Last cycle", lastDuration == null && lastEnergy == null ? null : [lastDuration == null ? null : this._wdMinutes(lastDuration), lastEnergy == null ? null : `${this._number(lastEnergy, 2)} kWh`].filter(Boolean).join(" · "), "mdi:history"],
      ["Last cycle energy", lastEnergy == null ? null : `${this._number(lastEnergy, 2)} kWh`, "mdi:lightning-bolt-outline"],
      ["Last cycle cost", lastCost && ucpNum(lastCost.state) != null ? `${this._number(ucpNum(lastCost.state), 2)} ${lastCost.attributes.unit_of_measurement ?? ""}`.trim() : null, "mdi:cash"],
      ["Maintenance", due, "mdi:wrench-clock"],
      ["Recommendations", suggestions > 0 ? String(suggestions) : null, "mdi:lightbulb-on-outline"],
    ]);
    return `<div class="center wd">
      ${c.hide_state ? "" : `<div class="wd-head"><button type="button" class="state-btn" data-tap="state" aria-label="Status"${this._state ? "" : " disabled"}>${ucpValue(available ? text : "Unavailable")}</button>${subtitle ? `<div class="muted">${ucpEscape(subtitle)}</div>` : ""}</div>`}
      ${bar}${actions}${profiles}</div>${stats}`;
  }

  // Pi-hole: Entitäten werden über das friendly_name-Präfix und die Rollenbezeichnung (deutsch/englisch) gefunden

  // DWD-Wetterwarnungen: Sensoren der Integration „Deutscher Wetterdienst (DWD) Weather Warnings"

  // Heller Karten-Hintergrund (dunkle Schrift): helle Tageslicht-Farben

  // Tagesaktivität (BirdNET): Zeilen (Name) x 24 Stunden aus einem Attribut {Name: [24 Werte]}, Zellfarbe nach Anzahl

  // Zeitraum der Karte: ohne Energie-Datumsauswahl die Gesamtstatistik, sonst Summe der Tageswerte aus der Historie

  // BirdNET: drei Tabs (Übersicht, Analysen – Zusammenfassung, Arten – Analysen) auf Basis des Packages birdnet_auswertung

  // Aktive Entitäten: nach Gruppen (Lampen, Fenster …) sortierte Liste dessen, was gerade an/offen ist
  _alGroups() {
    const c = this._config, hass = this._hass;
    const states = hass?.states ?? {};
    const exclude = new Set((c.al_exclude ?? []).map(ucpId));
    const wanted = new Set(Array.isArray(c.al_groups) ? c.al_groups : []);
    const ids = new Set([...(Array.isArray(c.entities) ? c.entities.map(ucpId).filter(Boolean) : [])]);
    const explicit = new Set(ids);
    if (wanted.size) for (const id of Object.keys(states)) {
      for (const key of wanted) if (UCP_AL_GROUPS[key]?.member(id, states[id])) { ids.add(id); break; }
    }
    const groups = new Map();
    for (const id of ids) {
      const state = states[id];
      if (!state || exclude.has(id)) continue;
      let key = Object.keys(UCP_AL_GROUPS).find((k) => (explicit.has(id) || wanted.has(k)) && UCP_AL_GROUPS[k].member(id, state));
      if (!key) { if (!["on", "open", "opening", "playing", "unlocked", "home"].includes(state.state)) continue; key = "other"; }
      else if (!UCP_AL_GROUPS[key].active(state)) continue;
      if (!groups.has(key)) groups.set(key, []);
      { const a = this._alArea(id); groups.get(key).push({ id, name: state.attributes.friendly_name ?? id, area: a.name, areaId: a.id, areaIcon: a.icon }); }
    }
    const order = [...Object.keys(UCP_AL_GROUPS), "other"];
    return order.filter((k) => groups.has(k)).map((k) => ({ key: k,
      def: UCP_AL_GROUPS[k] ?? { label: "Active", icon: "mdi:circle-medium", color: "#8a8f98" },
      items: groups.get(k).sort((a, b) => a.name.localeCompare(b.name, this._hass?.locale?.language)) }));
  }

  _alArea(id) {
    const h = this._hass;
    const entity = h?.entities?.[id];
    const areaId = entity?.area_id ?? h?.devices?.[entity?.device_id]?.area_id;
    const area = areaId && h?.areas?.[areaId];
    return { id: area ? areaId : "", name: area?.name || "", icon: area?.icon || "mdi:home-outline" };
  }

  // Chips einer Gruppe: bei „Bereich“ als Beschriftung je Bereich nur ein Chip mit Anzahl; Klick öffnet die Liste der aktiven Entitäten des Bereichs

  // Updates: Liste der update.*-Entitäten mit verfügbarem Update (nur lesen; Tippen öffnet die Details der Entität)
  _updates() {
    const c = this._config, hass = this._hass, states = hass?.states ?? {};
    // Quellen: Auswahl im Dropdown; ohne Eintrag (leere Liste) alle update.*-Entitäten; ältere Konfiguration mit up_platform wird weiter gelesen
    const sources = (Array.isArray(c.up_sources) ? c.up_sources : c.up_platform ? [c.up_platform] : ["marketplace"]).map((x) => String(x).trim().toLowerCase()).filter(Boolean);
    const exclude = new Set((c.up_exclude ?? []).map(ucpId));
    const manual = Array.isArray(c.entities) ? c.entities.map(ucpId).filter(Boolean) : [];
    // Spalten der Kopfzeile: links Supervisor (Integration hassio), rechts Marketplace; Farben je Quelle einstellbar
    const safe = (value, fallback) => { const v = ucpColorValue(value); return v && /^[^;"<>{}]+$/.test(v) ? v : fallback; };
    const defs = { hassio: { label: "Supervisor", color: safe(c.up_color_supervisor, "#41bdf5") }, marketplace: { label: "Marketplace", color: safe(c.up_color_marketplace, "#f0a030") } };
    const cols = Object.keys(defs).filter((k) => !sources.length || sources.includes(k));
    const ids = manual.length ? manual : Object.keys(states).filter((id) => ucpDomain(id) === "update");
    const rows = [];
    let unavailable = 0;
    for (const id of ids) {
      const state = states[id];
      if (!state || exclude.has(id) || ucpDomain(id) !== "update") continue;
      const platform = String(hass?.entities?.[id]?.platform ?? "").toLowerCase();
      if (!manual.length && sources.length && !sources.includes(platform)) continue;
      if (state.state === "unavailable" || state.state === "unknown") { unavailable++; continue; }
      const pending = state.state === "on";
      if (!pending && !c.up_show_all) continue;
      const a = state.attributes ?? {};
      rows.push({ id, pending, platform, busy: !!a.in_progress, from: a.installed_version, to: a.latest_version,
        name: String(a.friendly_name ?? a.title ?? id).replace(/\s+(Update|Aktualisierung)$/i, "") });
    }
    rows.sort((x, y) => (y.pending - x.pending) || x.name.localeCompare(y.name, hass?.locale?.language));
    const showVersions = c.up_show_versions !== false;
    // Chips und Versionen nutzen dieselben Elemente wie die Zusatzinformationen der State-Karte (dl.stats / div.stat mit dt und dd), damit jeder Style sein eigenes Aussehen liefert
    const stat = (label, value, extra = "") => `<div class="stat" style="--detail-align:center${extra}">${label ? `<dt>${ucpEscape(ucpT(label))}</dt>` : ""}<dd>${ucpEscape(value)}</dd></div>`;
    const version = (r) => {
      if (r.busy) return `<dl class="stats up-vers">${stat("", ucpT("Installing…"))}</dl>`;
      if (!showVersions || !(r.from || r.to)) return "";
      return `<dl class="stats up-vers">${r.pending && r.from && r.to ? stat("Installed", r.from) + stat("Latest", r.to) : stat(r.from || !r.pending ? "Installed" : "Latest", r.from ?? r.to)}</dl>`;
    };
    const col = (label, n, color) => stat(label, String(n), `${color ? `;--stat-fg:${color}` : ""}${n ? "" : ";opacity:.6"}`);
    const head = cols.length ? cols.map((k) => col(defs[k].label, rows.filter((r) => r.pending && r.platform === k).length, defs[k].color)).join("")
      : col("", rows.filter((r) => r.pending).length, "");
    const open = !!this._upOpen && rows.length > 0;
    const toggle = rows.length ? `<button type="button" class="up-toggle" data-up-toggle aria-expanded="${open}" aria-label="${ucpEscape(ucpT(open ? "Hide list" : "Show list"))}" title="${ucpEscape(ucpT(open ? "Hide list" : "Show list"))}"><ha-icon icon="${open ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon></button>` : "";
    return `<div class="up"><dl class="stats up-stats">${head}</dl>${toggle}${(open ? rows : []).map((r) =>
      `<div class="up-row${r.pending ? "" : " up-ok"}" role="button" tabindex="0" data-up="${ucpEscape(r.id)}"${defs[r.platform] ? ` style="--up-c:${defs[r.platform].color}"` : ""}><ha-state-icon data-state-icon="${ucpEscape(r.id)}" aria-hidden="true"></ha-state-icon><span class="up-name">${ucpEscape(r.name)}</span>${version(r)}</div>`).join("")}${unavailable ? `<div class="up-note">${ucpEscape(ucpT("{n} not available").replace("{n}", unavailable))}</div>` : ""}</div>`;
  }

  // Laufschrift: Dauer des Durchlaufs aus der Breite berechnen, damit die Geschwindigkeit (px pro Sekunde) immer gleich bleibt

  // Raum-Dialog der Minimal-Ansicht: Geräte dieses Raums in der Gruppe, bei Lampen/Schaltern mit "Alle ausschalten"
  _alRoomPopup(ref) {
    this._closePopup();
    const [groupKey, areaId = ""] = String(ref).split("|");
    const dialog = document.createElement("dialog");
    dialog.className = "mp-panel ucp-popup";
    dialog.style.width = "min(420px,92vw)";
    const head = document.createElement("div");
    head.className = "mp-panel-head";
    const title = document.createElement("span");
    title.className = "mp-panel-title";
    const close = document.createElement("button");
    close.type = "button"; close.className = "round sm"; close.innerHTML = ucpIcon("mdi:close");
    close.setAttribute("aria-label", ucpT("Close")); close.title = ucpT("Close");
    head.append(title, close);
    const body = document.createElement("div");
    body.className = "al al-pop";
    body.style.cssText = "overflow:auto;min-height:0";
    dialog.append(head, body);
    const popup = this._popup = { dialog, cards: [] };
    const draw = () => {
      const group = this._alGroups().find((g) => g.key === groupKey);
      const items = (group?.items ?? []).filter((it) => it.areaId === areaId);
      if (!items.length) { dialog.close(); return; }
      title.textContent = `${items[0].area || ucpT("No area")} · ${ucpT(group.def.label)}`;
      const all = group.def.toggle ? `<button type="button" class="al-all" data-al-all="${ucpEscape(items.map((i) => i.id).join(","))}">${ucpEscape(ucpT(group.def.toggle ? "Turn all off" : ""))}</button>` : "";
      const markup = `<div class="al-group">${items.map((it) => `<button type="button" class="al-row" data-al="${ucpEscape(it.id)}"><ha-state-icon data-state-icon="${ucpEscape(it.id)}" aria-hidden="true"></ha-state-icon><span class="al-name">${ucpEscape(it.name)}</span></button>`).join("")}</div>${all}`;
      if (markup === popup.markup) return;
      popup.markup = markup;
      body.innerHTML = markup;
      this._bindStateIcons(body);
    };
    popup.refresh = draw;
    body.addEventListener("click", (event) => {
      const all = event.target.closest?.("[data-al-all]");
      if (all) { this._hass.callService("homeassistant", "turn_off", { entity_id: all.dataset.alAll.split(",") }); return; }
      const row = event.target.closest?.("[data-al]");
      if (row) this._alTap(row.dataset.al);
    });
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => { if (this._popup === popup) this._popup = null; dialog.remove(); });
    this.shadowRoot.append(dialog);
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute("open", "");
    draw();
  }

  _alTap(id) {
    const mode = this._config.al_tap ?? "auto";
    if (mode === "none" || !this._hass) return;
    const toggle = mode === "auto" && ["light", "switch", "input_boolean", "fan"].includes(ucpDomain(id));
    if (toggle) this._hass.callService("homeassistant", "toggle", { entity_id: id });
    else this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
  }

  // Energy Power Flow: Energie-/Leistungsfluss des Hauses als SVG (Netz, PV, Speicher, Verbraucher, E-Auto um den Wechselrichter)
  // Animationen nach jedem Neuaufbau auf dieselbe Zeitbasis legen, damit Schein und Punkte gleichmäßig und im selben Takt laufen
  // Die Karte wird 1:1 in Pixeln gezeichnet (Schrift, Rahmen, Linien skalieren nicht); nur die Abstände zwischen den Spalten passen sich der Kartenbreite an

  // ===== Mediaplayer (inkl. Music-Assistant-Bibliothek) =====

  // Beim Schließen zurück zur Bibliotheksübersicht (beim nächsten Öffnen wird sie neu geladen)

  // Optional: Einträge der Home-Assistant-Medienquelle (media-source://, z. B. Ordner „Medien“) ausblenden

  // Aktuelle Wiedergabeposition (Sekunden), bei laufender Wiedergabe seit der letzten Aktualisierung fortgeschrieben

  // Visualizer wie beim Kartentyp Clock-Music: Balken am unteren Kartenrand, Farben aus dem Cover

  // Suche: bevorzugt media_player/search_media, sonst der Music-Assistant-Dienst music_assistant.search

  // Zeitleiste (Graph, Diagrammtyp "timeline"): je Entität eine Zeile mit Bändern für die Zeiten, in denen sie „an“ ist
  // (Verlauf aus der Datenbank, folgt der Energie-Datumsauswahl); Bandbreite = tatsächliche Laufzeit

  _stopData() {
    this._dataToken = null;
    clearInterval(this._interval);
    clearInterval(this._energyWatch);
    clearTimeout(this._wxRetry);
    this._wxConn?.removeEventListener?.("ready", this._wxReady);
    this._wxConn = null;
    if (this._unsubscribe) {
      Promise.resolve(this._unsubscribe()).catch(() => {});
      this._unsubscribe = null;
    }
  }

  _startData() {
    const c = this._config;
    if (!c || !this.isConnected || this._dataToken) return;
    const token = {};
    if (ucpIsClock(c.card_type)) {
      this._dataToken = token;
      this._interval = setInterval(() => this._render(), 1000);
    } else {}
  }

  /* --- Power Flow: Energiemodus (Zeitraum der Energie-Datumsauswahl) --- */

  // Alle konfigurierten Energie- und Leistungssensoren der Karte (Leistung wird bei Bedarf per Riemann-Summe integriert)

  // BirdNET: vergangene Tage der Energie-Datumsauswahl aus der Verlaufs-Datenbank (letzter Zustand je Tag, Attribut {Name: [24 Werte]})

}

if (!customElements.get(UCP_EDITOR)) customElements.define(UCP_EDITOR, UltimateCardEditor);
if (!customElements.get(UCP_TAG)) customElements.define(UCP_TAG, UltimateCardPackage);
if (!window.customCards.some((card) => card.type === UCP_TAG)) {
  window.customCards.push({
    type: UCP_TAG,
    name: "HA WashData Card",
    description: "Washer/dryer status with program, remaining time, phase and controls (WashData).",
    preview: true,
  });
}
})();
