// Game state for "Last Kopi at Warung Senja": one mutable object, created fresh
// by freshState(), plus the small helpers every module uses to read and change it.
// One clear job: hold the truth about the game; never draw or decide puzzles.

import { ITEM_DEFS } from './config.js';

export function freshState() {
  return {
    phase: 'title', // 'title' | 'play' | 'end'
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
    selectedItem: null, // inventory id or null
    inventory: ['matches', 'ticket'],
    dialogue: null, // { speaker, text } or null
    hover: null, // hotspot id under the cursor, or 'inventory:<id>', or null
    mouseX: 0,
    mouseY: 0,
    catPats: 0,
    radioOn: false,
    askedSugar: false,
    triedPlain: false,
    muted: false,
    sparkle: 0, // animation clock for hotspot glints
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!ITEM_DEFS[id]) return false;
  if (hasItem(state, id)) return false;
  state.inventory.push(id);
  return true;
}

export function removeItem(state, id) {
  const i = state.inventory.indexOf(id);
  if (i === -1) return false;
  state.inventory.splice(i, 1);
  if (state.selectedItem === id) state.selectedItem = null;
  return true;
}

export function setDialogue(state, speaker, text) {
  state.dialogue = { speaker, text };
}

export function clearDialogue(state) {
  state.dialogue = null;
}

// True once the whole puzzle chain is done and the ending is showing.
export function isFinished(state) {
  return state.served && state.ended;
}
