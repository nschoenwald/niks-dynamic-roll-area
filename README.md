# Nik's Dynamic Roll Area

[![Latest Downloads](https://img.shields.io/github/downloads/nschoenwald/niks-dynamic-roll-area/latest/module.zip?label=latest%20downloads)](https://github.com/nschoenwald/niks-dynamic-roll-area/releases/latest)
[![Total Downloads](https://img.shields.io/github/downloads/nschoenwald/niks-dynamic-roll-area/module.zip?label=total%20downloads)](https://github.com/nschoenwald/niks-dynamic-roll-area/releases)

A lightweight Foundry VTT module that ensures 3D dice rolled with **Dice So Nice** dynamically exclude the chat log and sidebar area across all screen resolutions, window sizes, and sidebar states.

---

## Compatibility

| | Minimum | Verified |
|---|---|---|
| **Foundry VTT** | V13 | V14 |

This module is **system-agnostic** — it works with any game system.

**Recommended:** [Dice So Nice](https://gitlab.com/riccisi/foundryvtt-dice-so-nice). Without it the module does nothing, and its setting is hidden.

---

## Features

- **Dynamic Exclusion**: 3D dice stay clear of the right-hand sidebar and chat log. With the sidebar collapsed, the space of the chat notifications stays free.
- **Resize Aware**: Follows window resizing, display scale changes and sidebar collapse/expand. After a window resize, Dice So Nice rebuilds its dice area and the new size is picked up then.
- **Respects Your Rollable Area**: If you set a custom rollable area in Dice So Nice, it always takes precedence.
- **Page Offset Aware**: If another module shifts the page down from the top, the dice area accounts for it.
- **Foundry V13 & V14 Compatible**.
- **Client Setting**: Per-client setting in Module Settings to turn the exclusion on or off. When off, Dice So Nice's own calculation is used. The setting only shows when Dice So Nice is active.

---

## Languages

🇬🇧 English · 🇩🇪 Deutsch · 🇫🇷 Français (thanks Kameleau)

Translations into other languages by native speakers are welcome as an issue or pull request.

---

## Modules by Nik

### 🧩 Nik's Tweaks
* **[Nik's Foundry Tweaks](https://github.com/nschoenwald/niks-foundry-tweaks)** – System-independent quality-of-life tweaks and the shared settings dashboard of Nik's Tweaks modules.

### 🎲 D&D 5e Specific
* **[Nik's DnD5e Tweaks](https://github.com/nschoenwald/niks-dnd5e-tweaks)** – Consolidated collection of quality-of-life enhancements and combat automation tweaks for DnD5e.
* **[Nik's Give & Take](https://github.com/nschoenwald/niks-give-and-take)** – Players hand items and money to other characters and the party, and take them from the party's stash.

### ⚔️ Combat & Token Tools
* **[Nik's Action HUD](https://github.com/nschoenwald/niks-action-hud)** – Sleek, modern canvas-docked Action HUD for quick access to attacks, spells, inventory, and utility rolls.
* **[Nik's Effects Panel](https://github.com/nschoenwald/niks-effects-panel)** – Floating panel next to the sidebar that shows the selected token's active effects, to check, disable or remove them without opening the character sheet.
* **[Nik's Token Tags](https://github.com/nschoenwald/niks-token-tags)** – Automatically numbers duplicate combatant NPCs (A, B, C…) with color-coded letter overlays.
* **[Nik's Shared NPC Initiative](https://github.com/nschoenwald/niks-shared-npc-initiative)** – Groups NPCs of the same type in combat so they share a single initiative roll.
* **[Nik's Movement Control](https://github.com/nschoenwald/niks-movement-control)** – GM controls to toggle player movement and automatically restrict/allow movement on combat start and end.
* **[Nik's Token Motion](https://github.com/nschoenwald/niks-token-motion)** – Tokens hop square by square like miniatures, lift and set down like chess pieces, or glide smoothly, and long moves no longer crawl across the map.
* **[Nik's Tiny Change Logs](https://github.com/nschoenwald/niks-tiny-changelogs)** – Compact, single-line chat messages logging token HP and Temp HP changes.

### 🎨 Visuals & Display
* **[Nik's Dynamic Roll Area](https://github.com/nschoenwald/niks-dynamic-roll-area)** – Dynamically restricts Dice So Nice 3D dice rolling area to exclude the sidebar / chat log across all screen resolutions and window sizes.

### ⚙️ Utilities & System Management
* **[Nik's Settings Locks](https://github.com/nschoenwald/niks-settings-locks)** – Soft-lock and hard-lock client settings and keybindings across all connected players.
* **[Nik's Compendium Search Tweaks](https://github.com/nschoenwald/niks-compendium-search-tweaks)** – Configure which compendium packs are included or excluded from native sidebar search.
* **[Nik's Copy Environment](https://github.com/nschoenwald/niks-copy-environment)** – Copy the list of systems, modules, and versions, and export/import game and player settings.
* **[Nik's Show & Tell](https://github.com/nschoenwald/niks-show-and-tell)** – Share popout images to chat and paste image files directly into chat messages.
* **[Nik's Zoom / Pan Options](https://github.com/nschoenwald/niks-zoom-pan-options)** – Touchpad and scroll wheel pan/zoom controls and canvas navigation enhancements.
* **[Nik's Scene Transformations](https://github.com/nschoenwald/niks-scene-transformations)** – Rotate scenes or add playable space around them, with tokens, walls, lights, tiles and regions moved along so everything stays in place.
* **[Nik's Wall Height](https://github.com/nschoenwald/niks-wall-height)** – Give walls a bottom and top elevation, so tokens, lights and sounds above or below a wall ignore it.
* **[Nik's Scene Defaults](https://github.com/nschoenwald/niks-scene-defaults)** – Set your own defaults for new scenes (grid, vision, fog, lighting, background and more), so you don't have to change them on every scene.
