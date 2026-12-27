# Nik's Dynamic Roll Area

[![Latest Downloads](https://img.shields.io/github/downloads/nschoenwald/niks-dynamic-roll-area/latest/module.zip?label=latest%20downloads)](https://github.com/nschoenwald/niks-dynamic-roll-area/releases/latest)
[![Total Downloads](https://img.shields.io/github/downloads/nschoenwald/niks-dynamic-roll-area/module.zip?label=total%20downloads)](https://github.com/nschoenwald/niks-dynamic-roll-area/releases)

A lightweight Foundry VTT module that ensures 3D dice rolled with **Dice So Nice** dynamically exclude the chat log and sidebar area across all screen resolutions, window sizes, and sidebar states.

---

## Compatibility

| | Minimum | Verified |
|---|---|---|
| **Foundry VTT** | 14.371 | 14.371 |

This module is **system-agnostic** — it works with any game system.

**Recommended:** [Dice So Nice](https://gitlab.com/riccisi/foundryvtt-dice-so-nice). Without it the module does nothing, and its setting is hidden.

---

## Features

- **Dynamic Exclusion**: 3D dice stay clear of the right-hand sidebar and chat log. With the sidebar collapsed, the chat notifications stay free while they are shown; otherwise dice can roll up to the sidebar tabs.
- **Follows Your Interface**: Accounts for Foundry's interface scale, the chat notification settings, a popped-out chat and a camera dock on the right-hand side.
- **Resize Aware**: Follows window resizing, display scale changes and sidebar collapse/expand. After a window resize, Dice So Nice rebuilds its dice area and the new size is picked up then.
- **Respects Your Dice Board**: If you use the Dice Board of Dice So Nice 7, or a custom rollable area in Dice So Nice 6.4, it always takes precedence.
- **Page Offset Aware**: If another module shifts the page down from the top, the dice area accounts for it.
- **Client Setting**: Per-client setting in Module Settings to turn the exclusion on or off. When off, Dice So Nice's own calculation is used. The setting only shows when Dice So Nice is active.

---

## Languages

🇬🇧 English · 🇩🇪 Deutsch · 🇫🇷 Français (thanks Kameleau)

Translations into other languages by native speakers are welcome as an issue or pull request.

---

## Modules by Nik

All modules by Nik, with what they do: **[nschoenwald.github.io](https://nschoenwald.github.io/)**
