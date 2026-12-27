const MODULE_ID = "niks-dynamic-roll-area";

/** Fallback delay (ms) after a sidebar collapse/expand, in case no transitionend arrives (e.g. transitions disabled). */
const COLLAPSE_FALLBACK_DELAY = 500;

/** Largest part of the window width that may be kept clear, so the dice always have some room left. */
const MAX_MARGIN_RATIO = 0.75;

/** Instances of Dice3D that are already patched. */
const patched = new WeakSet();

/** Cancels the wait for the current sidebar slide. Null while the sidebar isn't moving. */
let cancelCollapseWait = null;

/* -------------------------------------------- */
/*  Measuring                                   */
/* -------------------------------------------- */

/**
 * Distance from the right edge of the window to the left edge of an element, as drawn on screen.
 * Unlike the element's width, this includes the interface scale (a CSS transform) and anything docked further right.
 * @param {HTMLElement|null} element
 * @returns {number}    0 if the element is missing or not displayed
 */
function getReachFromRight(element) {
    const rect = element?.getBoundingClientRect();
    return rect?.width ? Math.max(0, window.innerWidth - rect.left) : 0;
}

/**
 * Space in pixels that the 3D dice must keep clear on the right-hand side: the sidebar, and next to a collapsed
 * sidebar also the chat notifications while Foundry shows them.
 * @returns {number}
 */
function getRightMargin() {
    let margin = getReachFromRight(document.getElementById("sidebar"));
    const expanded = document.getElementById("sidebar-content")?.classList.contains("expanded");
    if (!expanded) {
        // Foundry hides the log inside the notifications area whenever the notifications are off.
        const notifications = document.getElementById("chat-notifications");
        const log = notifications?.querySelector(".chat-log");
        if (log && !log.hidden) margin = Math.max(margin, getReachFromRight(notifications));
    }
    return Math.min(Math.ceil(margin), Math.floor(window.innerWidth * MAX_MARGIN_RATIO));
}

/**
 * Offset of the page body from the top, which Dice So Nice also subtracts when it sizes its canvas.
 * @returns {number}
 */
function getBodyTop() {
    return parseInt(window.getComputedStyle(document.body).top, 10) || 0;
}

/* -------------------------------------------- */
/*  Dice So Nice                                */
/* -------------------------------------------- */

/**
 * Whether the dice roll in an area the player chose: a Dice Board (Dice So Nice 7) or a custom rollable area (6.4).
 * @param {object} dice3d - The Dice3D instance
 * @param {object} [rollingArea] - What Dice So Nice 6.4 passes to _computeDimensions
 * @returns {boolean}
 */
function hasOwnArea(dice3d, rollingArea) {
    // Dice So Nice 7 keeps the area on the instance, and passes the size of the canvas instead of an area.
    return dice3d.rollArea ? !!dice3d.rollArea.rect : !!rollingArea;
}

/**
 * Patches Dice3D#_computeDimensions so the play area leaves out the sidebar and the body offset.
 * A Dice Board or custom rollable area configured in Dice So Nice always takes precedence.
 * @param {object} dice3d - The Dice3D instance
 */
function patchDice3D(dice3d) {
    if (!dice3d || patched.has(dice3d)) return;
    const original = dice3d._computeDimensions;
    if (typeof original !== "function") {
        console.warn(`${MODULE_ID} | This Dice So Nice version has no _computeDimensions method; the module is inactive.`);
        return;
    }
    patched.add(dice3d);

    dice3d._computeDimensions = function(...args) {
        const dimensions = original.apply(this, args);
        if (hasOwnArea(this, args[0]) || !game.settings.get(MODULE_ID, "enabled")) return dimensions;
        // A size that was passed in is the one of the current canvas, which already leaves out the body offset.
        if (!args[0]) dimensions.height -= getBodyTop();
        dimensions.margin.right = getRightMargin();
        return dimensions;
    };
}

/**
 * Re-applies the play area boundaries once the Dice So Nice box is initialized.
 * Only changes the boundaries: window resizes are left to Dice So Nice, which rebuilds the canvas itself.
 */
async function updatePlayArea() {
    const dice3d = game.dice3d;
    if (!patched.has(dice3d) || (typeof dice3d.resizePlayArea !== "function")) return;
    try {
        // Stays null when the player has turned the 3D dice off: the box never initializes then.
        await dice3d.box?.ready;
        if (!dice3d.box?.initialized) return;
        // The sidebar doesn't matter to a Dice Board.
        if (hasOwnArea(dice3d)) return;
        // After a window resize, the canvas keeps its old size until Dice So Nice rebuilds it with fresh boundaries.
        // Applying the new window size to the old canvas would misplace the dice.
        // Read from the style: Dice So Nice hides the canvas between rolls, so its measured width can be 0.
        if (parseInt(dice3d.canvas?.style.width, 10) !== window.innerWidth) return;
        dice3d.resizePlayArea();
    } catch (err) {
        console.error(`${MODULE_ID} | Could not update the Dice So Nice play area.`, err);
    }
}

/** Updates soon, unless the sidebar is still sliding: the end of the slide updates anyway. */
const triggerUpdate = foundry.utils.debounce(() => {
    if (!cancelCollapseWait) updatePlayArea();
}, 100);

/** Updates once the sidebar has finished sliding. */
function updateAfterCollapse() {
    cancelCollapseWait?.();
    const content = document.getElementById("sidebar-content");

    // transitionend bubbles, so ignore transitions of child elements.
    const onTransitionEnd = (event) => {
        if ((event.target === content) && (event.propertyName === "margin-right")) finish();
    };
    const timer = setTimeout(() => finish(), COLLAPSE_FALLBACK_DELAY);
    const cleanup = () => {
        content?.removeEventListener("transitionend", onTransitionEnd);
        clearTimeout(timer);
        cancelCollapseWait = null;
    };
    const finish = () => {
        cleanup();
        updatePlayArea();
    };

    content?.addEventListener("transitionend", onTransitionEnd);
    cancelCollapseWait = cleanup;
}

/* -------------------------------------------- */
/*  Hooks                                       */
/* -------------------------------------------- */

Hooks.once("init", () => {
    const active = game.modules.get("dice-so-nice")?.active ?? false;
    game.settings.register(MODULE_ID, "enabled", {
        name: "NIKS_DYNAMIC_ROLL_AREA.SettingsEnabledName",
        hint: "NIKS_DYNAMIC_ROLL_AREA.SettingsHint",
        scope: "client",
        // Without Dice So Nice the setting has nothing to change.
        config: active,
        type: Boolean,
        default: true,
        onChange: () => updatePlayArea()
    });
    if (!active) return;

    // Called while Dice3D is constructed, before it builds its first dice box.
    Hooks.on("diceSoNiceInit", patchDice3D);
    // The interface may have changed since the box was built.
    Hooks.on("diceSoNiceReady", triggerUpdate);

    Hooks.on("collapseSidebar", updateAfterCollapse);
    Hooks.on("renderSidebar", triggerUpdate);
    // Called when the chat input moves or the notifications are switched on or off: interface settings (scale,
    // notifications), sidebar tab changes, chat popout opened or closed.
    Hooks.on("renderChatInput", triggerUpdate);
    // The camera dock can sit to the right of the sidebar.
    Hooks.on("renderCameraViews", triggerUpdate);
});
