// Entry point for "Last Kopi at Warung Senja": create the state, wire input and
// sound, apply screenshot mode, then run the animation loop that repaints the
// scene every frame. One clear job: start the game and keep it running.

import { CANVAS_HEIGHT, CANVAS_WIDTH } from './config.js';
import { freshState } from './state.js';
import { drawScene } from './render.js';
import { attachInput } from './input.js';
import { createSfx } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = freshState();
const sfx = createSfx(state);

attachInput(canvas, state, sfx);

// Report script errors into the document title so a headless play-test can see
// them without opening devtools.
window.addEventListener('error', (event) => {
  document.title = `GAME ERROR: ${event.message}`;
});

// Expose the live state for debugging and for the maker's play-tests.
window.__game = { state, canvas };

// Screenshot mode (?shot=...) poses the game deterministically; otherwise the
// title screen waits for the player's first click.
applyShot(state);

let last = performance.now();
function frame(now) {
  const dt = now - last;
  last = now;
  state.sparkle += dt / 16;
  drawScene(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
void CANVAS_WIDTH;
void CANVAS_HEIGHT;
