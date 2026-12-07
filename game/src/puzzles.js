// Puzzle logic for "Last Kopi at Warung Senja": what happens when the player
// clicks a hotspot, with or without an inventory item selected. The chain is
// light the stove -> boil the kettle -> fill the cup -> sweeten it -> serve it.
// One clear job: rules. No drawing, no dialogue text of its own.

import { addItem, hasItem, removeItem, setDialogue } from './state.js';
import { examineHotspot, talkToBuRatna, talkToCat, talkToPakTono, talkToRadio } from './dialogue.js';

// Using an inventory item on a hotspot. Returns true when the pair did something.
export function useItemOnHotspot(state, itemId, hotspotId) {
  // Matches + stove: the first puzzle stage.
  if (itemId === 'matches' && hotspotId === 'stove') {
    if (state.stoveLit) {
      setDialogue(state, 'Rani', 'It is already lit. Save the matches — the night is long and the warung is old.');
      return true;
    }
    state.stoveLit = true;
    removeItem(state, 'matches');
    setDialogue(state, 'Rani', 'Whoosh. The old flame wakes up. Somewhere, a kettle clears its throat.');
    return true;
  }
  // Matches on anything else: a small joke, no progress.
  if (itemId === 'matches') {
    setDialogue(state, 'Rani', 'I am not setting that on fire. Tonight is dramatic enough already.');
    return true;
  }
  // Sugar cubes + cup: the sweetening stage. Only a filled cup can be sweetened.
  if (itemId === 'sugar' && hotspotId === 'cup') {
    if (!state.cupFilled) {
      setDialogue(state, 'Rani', 'Sugar first, kopi later? No. The cup needs kopi before it earns its sugar.');
      return true;
    }
    if (state.sugarAdded) {
      setDialogue(state, 'Rani', 'It is sweet enough. Any more and Bu Ratna will taste the spoon, not the kopi.');
      return true;
    }
    state.sugarAdded = true;
    removeItem(state, 'sugar');
    setDialogue(state, 'Rani', 'Two cubes, stirred twice. Bu Ratna\u2019s exact order, exactly right.');
    return true;
  }
  if (itemId === 'sugar') {
    setDialogue(state, 'Rani', 'Sugar goes in the cup, not on that. Mochi already tried that joke.');
    return true;
  }
  // The finished kopi + Bu Ratna: the win.
  if (itemId === 'kopi' && hotspotId === 'buratna') {
    serveKopi(state);
    return true;
  }
  if (itemId === 'kopi') {
    setDialogue(state, 'Rani', 'This kopi has one destination: Bu Ratna, at the table, before nine o\u2019clock.');
    return true;
  }
  // Bus ticket: shown to Bu Ratna, she remembers her own bus.
  if (itemId === 'ticket' && hotspotId === 'buratna') {
    setDialogue(state, 'Bu Ratna', 'Your ticket? Keep it, dear. Mine is the nine o\u2019clock. Yours is wherever the road still goes.');
    return true;
  }
  if (itemId === 'ticket') {
    setDialogue(state, 'Rani', 'My bus ticket. One way, nowhere urgent. Not for this.');
    return true;
  }
  if (itemId === 'coin' && hotspotId === 'buratna') {
    setDialogue(state, 'Bu Ratna', 'Keep your coin, dear. Tonight the kopi is on the house. The house is closing, but still.');
    return true;
  }
  return false;
}

// Direct clicks on hotspots with no item selected.
export function clickHotspot(state, id) {
  switch (id) {
    case 'paktono':
      talkToPakTono(state);
      return;
    case 'buratna':
      talkToBuRatna(state);
      return;
    case 'cat':
      talkToCat(state);
      // Third pat: the cat gives up the hidden sugar cubes.
      if (state.catPats >= 3 && !hasItem(state, 'sugar') && !state.sugarAdded) {
        addItem(state, 'sugar');
        setDialogue(state, 'Mochi', 'Mrrp! (Translation: fine. Sugar cubes, under the table. Now pet me again.)');
      }
      return;
    case 'radio':
      talkToRadio(state);
      return;
    case 'kettle':
      if (state.stoveLit && !state.waterBoiled) {
        state.waterBoiled = true;
        setDialogue(state, 'Rani', 'The kettle sings! Boiling water, ready for the cup. Careful — it bites.');
      } else {
        examineHotspot(state, 'kettle');
      }
      return;
    case 'cup':
      if (state.waterBoiled && !state.cupFilled) {
        state.cupFilled = true;
        addItem(state, 'kopi');
        setDialogue(state, 'Rani', 'Poured. Black kopi, steaming. It still needs sugar — Bu Ratna can taste a missing cube from across the street.');
      } else if (state.cupFilled && !state.sugarAdded) {
        setDialogue(state, 'Rani', 'Black kopi, no sugar yet. One cube short of perfect.');
      } else {
        examineHotspot(state, 'cup');
      }
      return;
    case 'stove':
    case 'sugar':
    case 'bus':
      examineHotspot(state, id);
      return;
    default:
      examineHotspot(state, id);
  }
}

// The ending: Bu Ratna drinks, pays in story instead of money, and the warung
// closes. The old coin is her tip — a keepsake, not a purchase.
export function serveKopi(state) {
  if (!state.sugarAdded) {
    state.triedPlain = true;
    setDialogue(state, 'Bu Ratna', 'No sugar? Rani, you know my order. My teeth filed a formal complaint.');
    return;
  }
  state.served = true;
  removeItem(state, 'kopi');
  addItem(state, 'coin');
  state.endLine = 'Bu Ratna finishes the last kopi at Warung Senja, tucks an old coin into Rani\u2019s hand, and catches the nine o\u2019clock bus. The shutters come down. Mochi keeps the sugar.';
  state.phase = 'end';
  state.ended = true;
  state.elapsedSec = Math.round((Date.now() - state.startedAt) / 1000);
  setDialogue(state, 'Bu Ratna', 'Best kopi in Jakarta. Tell your grandkids about tonight, dear. I certainly will.');
}
