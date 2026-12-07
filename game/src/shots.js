// Screenshot mode for "Last Kopi at Warung Senja": deterministic game states
// for the maker's screenshots, driven by ?shot=start|brew|serve|end (and an
// optional &seed=). A screenshot must show the real game at its best, so each
// mode sets the state exactly as a player would reach it mid-game.
// One clear job: pose the game for its screenshots.

import { addItem, removeItem, setDialogue } from './state.js';
import { INTRO } from './dialogue.js';

// Returns true when a shot mode was applied (the caller then skips the title).
export function applyShot(state) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return false;
  state.phase = 'play';
  state.startedAt = Date.now() - 60000;
  state.clicks = shot === 'start' ? 3 : shot === 'brew' ? 9 : shot === 'serve' ? 14 : 18;
  if (shot === 'start') {
    setDialogue(state, INTRO.speaker, INTRO.text);
    return true;
  }
  if (shot === 'brew') {
    state.stoveLit = true;
    state.waterBoiled = true;
    state.cupFilled = true;
    removeItem(state, 'matches');
    addItem(state, 'sugar');
    addItem(state, 'kopi');
    setDialogue(state, 'Rani', 'Poured. Black kopi, steaming. It still needs sugar — Bu Ratna can taste a missing cube from across the street.');
    return true;
  }
  if (shot === 'serve') {
    state.stoveLit = true;
    state.waterBoiled = true;
    state.cupFilled = true;
    state.sugarAdded = true;
    removeItem(state, 'matches');
    addItem(state, 'kopi');
    setDialogue(state, 'Bu Ratna', 'Is that my kopi I smell? Bring it here, dear. The nine o\u2019clock bus waits for no one — except me, once.');
    return true;
  }
  if (shot === 'end') {
    state.stoveLit = true;
    state.waterBoiled = true;
    state.cupFilled = true;
    state.sugarAdded = true;
    state.served = true;
    state.ended = true;
    state.phase = 'end';
    state.elapsedSec = 74;
    removeItem(state, 'matches');
    addItem(state, 'coin');
    state.endLine = 'Bu Ratna finishes the last kopi at Warung Senja, tucks an old coin into Rani\u2019s hand, and catches the nine o\u2019clock bus. The shutters come down. Mochi keeps the sugar.';
    setDialogue(state, 'Bu Ratna', 'Best kopi in Jakarta. Tell your grandkids about tonight, dear. I certainly will.');
    return true;
  }
  return false;
}
