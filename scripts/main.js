const MODULE_ID = "niks-dynamic-roll-area";

/** Fallback delay (ms) after a sidebar collapse/expand, in case no transitionend arrives (e.g. transitions disabled). */
const COLLAPSE_FALLBACK_DELAY = 500;

/** How long to wait for the Dice So Nice box to finish initializing: polls × interval (ms). */
const BOX_READY_POLLS = 50;
const BOX_READY_INTERVAL = 100;

/**
 * Width in pixels that the 3D dice must keep clear on the right-hand side.
 * Expanded: the whole sidebar (tabs + content). Collapsed: the width of the sidebar content, which is where
 * the chat notifications appear. Hidden interface: 0.
 * Compatible with Foundry V13 & V14 (both use the `expanded` class on `#sidebar-content`).
 * @returns {number}
 */
function getSidebarWidth() {
    const sidebar = ui.sidebar?.element ?? document.getElementById("sidebar");
    if (!sidebar) return 0;

    const content = document.getElementById("sidebar-content");
    // Same check as Sidebar#expanded, without its getter throwing before the first render.
    const expanded = content?.classList.contains("expanded") ?? true;
    if (expanded) return sidebar.offsetWidth;
    return content?.offsetWidth || sidebar.offsetWidth;
}

/**
 * Offset of the page body from the top, which Dice So Nice also subtracts when it sizes its canvas.
 * @returns {number}
 */
function getBodyTop() {
    return parseInt(window.getComputedStyle(document.body).top, 10) || 0;
}

/**
 * Re-applies the play area boundaries once the Dice So Nice box is initialized.
 * Only changes the boundaries: window resizes are left to Dice So Nice, which rebuilds the canvas itself.
 */
async function updatePlayArea() {
    const dice3d = game.dice3d;
    if (!dice3d?._niksDynamicRollAreaPatched || (typeof dice3d.resizePlayArea !== "function")) return;
    try {
        // DSN up to 6.2 keeps the box initialization promise in _boxReady; later versions don't, so poll briefly.
        if (dice3d._boxReady) await dice3d._boxReady;
        for (let i = 0; !dice3d.box?.initialized && (i < BOX_READY_POLLS); i++) {
            await new Promise(resolve => setTimeout(resolve, BOX_READY_INTERVAL));
        }
        if (dice3d.box?.initialized) dice3d.resizePlayArea();
    } catch (err) {
        console.error(`${MODULE_ID} | Could not update the Dice So Nice play area.`, err);
    }
}

const triggerUpdate = foundry.utils.debounce(updatePlayArea, 100);

/**
 * Patches Dice3D#_computeDimensions so the play area leaves out the sidebar and the body offset.
 * A custom rollable area configured in Dice So Nice always takes precedence.
 * @param {object} dice3d - The Dice3D instance
 */
function setupDynamicRollArea(dice3d) {
    if (!dice3d || dice3d._niksDynamicRollAreaPatched) return;
    const original = dice3d._computeDimensions;
    if (typeof original !== "function") {
        console.warn(`${MODULE_ID} | This Dice So Nice version has no _computeDimensions method; the module is inactive.`);
        return;
    }
    dice3d._niksDynamicRollAreaPatched = true;

    dice3d._computeDimensions = function(rollingArea, ...args) {
        if (rollingArea || !game.settings.get(MODULE_ID, "enabled")) return original.call(this, rollingArea, ...args);
        return {
            width: window.innerWidth,
            height: window.innerHeight - 1 - getBodyTop(),
            margin: { top: 0, bottom: 0, left: 0, right: getSidebarWidth() }
        };
    };

    updatePlayArea();
}

Hooks.once("init", () => {
    game.settings.register(MODULE_ID, "enabled", {
        name: "NIKS_DYNAMIC_ROLL_AREA.SettingsEnabledName",
        hint: "NIKS_DYNAMIC_ROLL_AREA.SettingsHint",
        scope: "client",
        // Without Dice So Nice the setting has nothing to change.
        config: game.modules.get("dice-so-nice")?.active ?? false,
        type: Boolean,
        default: true,
        onChange: () => updatePlayArea()
    });
});

Hooks.on("diceSoNiceReady", setupDynamicRollArea);

Hooks.on("renderSidebar", triggerUpdate);

/** Cleans up the pending listener of the last sidebar collapse/expand. */
let cancelCollapseWait = null;

Hooks.on("collapseSidebar", () => {
    cancelCollapseWait?.();
    const content = document.getElementById("sidebar-content");

    // Measure once the sidebar has finished sliding. transitionend bubbles, so ignore transitions of child elements.
    const onTransitionEnd = (event) => {
        if ((event.target === content) && (event.propertyName === "margin-right")) finish();
    };
    const timer = setTimeout(() => finish(), COLLAPSE_FALLBACK_DELAY);
    const cleanup = () => {
        content?.removeEventListener("transitionend", onTransitionEnd);
        clearTimeout(timer);
        if (cancelCollapseWait === cleanup) cancelCollapseWait = null;
    };
    const finish = () => {
        cleanup();
        updatePlayArea();
    };

    content?.addEventListener("transitionend", onTransitionEnd);
    cancelCollapseWait = cleanup;
});
