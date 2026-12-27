# Changelog

All notable changes to this project will be documented in this file.

## [14.4.1] - 2026-12-27
### Fixed
- **Dice So Nice 7**: Dice stay on the new Dice Board. Before, the module replaced the board's edges with the whole screen, so dice could roll off it. This also affected custom rollable areas, which Dice So Nice 7 turns into boards.

## [14.4.0] - 2026-12-24
### Fixed
- **Interface scale**: The dice area now follows Foundry's interface scale. Before, dice could roll under an enlarged sidebar, and a reduced one wasted table space.
- **Chat notifications**: With the sidebar collapsed, dice no longer roll over the edge of the chat notifications.
- **Camera dock**: With the camera dock on the right-hand side, dice stay clear of both the dock and the sidebar.

### Changed
- **More room for dice**: With the sidebar collapsed and no chat notifications showing, dice can use the space up to the sidebar tabs.
- The dice area updates right away when you change the interface scale or chat notification settings, pop out the chat, or move the camera dock.
- The dice area is correct from the first roll after loading.
- **Foundry 14.371 or newer** is now required. Foundry V13 is no longer supported.

## [14.3.3] - 2026-12-06
### Changed
- **French translation**: The setting description is in French again, reviewed by Kameleau. Thank you!

## [14.3.2] - 2026-11-30
### Changed
- **Foundry 14.371**: Verified with Foundry 14.371. Nothing else changes.

## [14.3.1] - 2026-11-29
### Fixed
- A custom rollable area set in Dice So Nice is respected again. Before, the module replaced it, so dice could roll outside the visible area.
- Resizing the window no longer briefly throws dice at the wrong size or position before Dice So Nice has rebuilt its dice area.
- Collapsing or expanding the sidebar now reliably updates the dice area once the sidebar has finished sliding.
- If another module shifts the page down from the top, dice no longer roll below the bottom edge.

### Changed
- The setting now explains what it does, and only shows when Dice So Nice is active.
- README: Dice So Nice is listed as recommended, not required.

## [14.3.0] - 2026-11-09
### Added
- **French translation**: The module is now available in French, reviewed by Kameleau. Thank you!

## [14.2.1] - 2026-11-04
### Removed
- Removed the French, Spanish, Italian, Brazilian Portuguese, Japanese, Polish and Czech translations. They were machine-translated and never checked by a native speaker. Players who use Foundry in one of these languages now see this module in English. Translations by native speakers are welcome as an issue or pull request.

## [14.2.0] - 2026-11-02
### Added
- The module is now available in German, French, Spanish, Italian, Brazilian Portuguese, Japanese, Polish and Czech.

## [14.1.0] - 2026-10-25

### Improved
- **Performance Optimization**: Eliminated redundant boundary recalculations and background physics updates on sidebar tab navigation.
- **Reliable Boundary Updates**: Ensured 3D dice physics barriers reliably and dynamically exclude the chat log and sidebar across all window resolutions, display scales, and sidebar states.

## [14.0.0] - 2026-07-29

### Added
- **Initial Release**.
- **Dynamic Roll Area Exclusion**: Automatically restricts the 3D dice physics rolling boundaries for **Dice So Nice** to exclude the right-hand chat log / sidebar.
- **Responsive Updates**: Dynamically adapts boundaries across all screen resolutions, window resizing, and sidebar collapse/expand transitions.
- **Foundry V13 & V14 Compatibility**: Fully compatible with modern Foundry VTT Application architecture and DOM structures.
- **Module Setting**: Added a client setting to enable or disable dynamic sidebar exclusion per player.
