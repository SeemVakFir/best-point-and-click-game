// Input for "Last Kopi at Warung Senja": mouse hover and clicks, inventory
// selection, keyboard shortcuts. It translates a pointer position into a hotspot
// or an inventory slot and hands the action to the puzzle rules.
// One clear job: turn pointer and keyboard events into game actions.

import { CANVAS_HEIGHT, CANVAS_WIDTH, HOTSPOTS } from './config.js';
import { clearDialogue, hasItem, setDialogue } from './state.js';
import { clickHotspot, useItemOnHotspot } from './puzzles.js';
import { INTRO } from './dialogue.js';

function canvasPos(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
  };
}

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    if (h.shape === 'circle') {
      const dx = x - h.cx;
      const dy = y - h.cy;
      if (dx * dx + dy * dy <= h.r * h.r) return h;
    } else if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
      return h;
    }
  }
  return null;
}

// Inventory slots mirror render.js's layout: slot i starts at x = 300 + i*120.
export function inventorySlotAt(state, x, y) {
  if (y < 650 || y > 710) return null;
  for (let i = 0; i < state.inventory.length; i++) {
    const sx = 300 + i * 120;
    if (x >= sx && x <= sx + 108) return state.inventory[i];
  }
  return null;
}

export function attachInput(canvas, state, sfx) {
  canvas.addEventListener('mousemove', (event) => {
    const p = canvasPos(canvas, event);
    state.mouseX = p.x;
    state.mouseY = p.y;
    if (state.phase !== 'play') {
      state.hover = null;
      return;
    }
    const slot = inventorySlotAt(state, p.x, p.y);
    if (slot) {
      state.hover = `inventory:${slot}`;
      return;
    }
    const h = hotspotAt(p.x, p.y);
    state.hover = h ? h.id : null;
  });

  canvas.addEventListener('click', (event) => {
    const p = canvasPos(canvas, event);
    state.mouseX = p.x;
    state.mouseY = p.y;
    if (state.phase === 'title') {
      state.phase = 'play';
      state.startedAt = Date.now();
      setDialogue(state, INTRO.speaker, INTRO.text);
      sfx.click();
      return;
    }
    if (state.phase === 'end') return;
    state.clicks += 1;
    // Clicking the dialogue box dismisses it.
    if (state.dialogue && p.x >= 140 && p.x <= 1140 && p.y >= 500 && p.y <= 626) {
      clearDialogue(state);
      return;
    }
    const slot = inventorySlotAt(state, p.x, p.y);
    if (slot) {
      state.selectedItem = state.selectedItem === slot ? null : slot;
      sfx.click();
      return;
    }
    const h = hotspotAt(p.x, p.y);
    if (!h) {
      state.selectedItem = null;
      return;
    }
    if (state.selectedItem) {
      const used = useItemOnHotspot(state, state.selectedItem, h.id);
      if (used) {
        sfx.use();
        state.selectedItem = null;
      }
      return;
    }
    clickHotspot(state, h.id);
    sfx.click();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'r' || event.key === 'R') {
      restartGame(state);
    } else if (event.key === 'm' || event.key === 'M') {
      state.muted = !state.muted;
      setDialogue(state, 'Rani', state.muted ? 'Radio off. The dusk sounds better quiet, anyway.' : 'Sound on. The warung hums again.');
    } else if (event.key === 'Escape') {
      state.selectedItem = null;
      clearDialogue(state);
    } else if (state.phase === 'play' && /^[1-9]$/.test(event.key)) {
      const i = Number(event.key) - 1;
      if (i < state.inventory.length) {
        const id = state.inventory[i];
        state.selectedItem = state.selectedItem === id ? null : id;
      }
    }
  });
}

// Fresh start, keeping the same state object so the loop never re-binds.
export function restartGame(state) {
  const keepMuted = state.muted;
  const fresh = {
    phase: 'play',
    stoveLit: false,
    waterBoiled: false,
    cupFilled: false,
    sugarAdded: false,
    served: false,
    ended: false,
    endLine: '',
    clicks: 0,
    startedAt: Date.now(),
    elapsedSec: 0,
    selectedItem: null,
    inventory: ['matches', 'ticket'],
    dialogue: { speaker: INTRO.speaker, text: INTRO.text },
    hover: null,
    mouseX: state.mouseX,
    mouseY: state.mouseY,
    catPats: 0,
    radioOn: false,
    askedSugar: false,
    triedPlain: false,
    muted: keepMuted,
    sparkle: state.sparkle,
  };
  Object.assign(state, fresh);
  void hasItem;
}
