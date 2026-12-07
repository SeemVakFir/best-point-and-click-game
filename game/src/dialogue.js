// Dialogue for "Last Kopi at Warung Senja": every line anyone says, including the
// lines that change because an NPC remembers what the player already did.
// One clear job: words. No drawing, no puzzle logic, no state writes except
// through the helpers in state.js.

import { setDialogue } from './state.js';

export const INTRO = {
  speaker: 'Rani',
  text: 'One last customer, one last kopi. Then Pak Tono retires and I lose my free refills forever.',
};

// Pak Tono remembers whether the stove is lit and whether you asked about sugar.
export function talkToPakTono(state) {
  if (!state.stoveLit) {
    setDialogue(state, 'Pak Tono', 'Rani! The stove went cold again. Light it with your matches, or Bu Ratna will drink my excuses instead.');
  } else if (!state.sugarAdded && !state.askedSugar) {
    state.askedSugar = true;
    setDialogue(state, 'Pak Tono', 'Sugar? The jar is empty, child. Mochi knocked it over again. Check under the table — the cat hides everything there.');
  } else if (state.sugarAdded) {
    setDialogue(state, 'Pak Tono', 'That smells like 1987. You brew it just like your mother did. Don\u2019t tell her I said that.');
  } else {
    setDialogue(state, 'Pak Tono', 'Kettle first, then cup, then sugar. Same order for thirty years. The stove remembers, even if I don\u2019t.');
  }
}

// Bu Ratna remembers a plain (unsweetened) coffee served to her, and she will
// say so. She is the win condition: only sweet kopi satisfies her.
export function talkToBuRatna(state) {
  if (state.served) {
    setDialogue(state, 'Bu Ratna', 'Best kopi in Jakarta. Tell your grandkids about tonight, dear. I certainly will.');
  } else if (state.triedPlain) {
    setDialogue(state, 'Bu Ratna', 'No sugar? Rani, you know my order. My teeth filed a formal complaint.');
  } else if (state.sugarAdded) {
    setDialogue(state, 'Bu Ratna', 'Is that my kopi I smell? Bring it here, dear. The nine o\u2019clock bus waits for no one — except me, once.');
  } else {
    setDialogue(state, 'Bu Ratna', 'Kopi tubruk, extra sugar, like always. My bus leaves at nine. No pressure, dear.');
  }
}

// Mochi the cat: the third pat gives the hint. The cat never forgets a pat.
export function talkToCat(state) {
  state.catPats += 1;
  if (state.catPats === 1) {
    setDialogue(state, 'Mochi', 'Mrrp. (Translation: the sugar is mine now.)');
  } else if (state.catPats === 2) {
    setDialogue(state, 'Mochi', 'Mrrp mrrp. (Translation: I did not knock the jar over. It fell. Onto my paw. Twice.)');
  } else {
    setDialogue(state, 'Mochi', 'Mrrp! (Translation: fine. Look under the table, near the loose floorboard. Now pet me again.)');
  }
}

export function talkToRadio(state) {
  state.radioOn = !state.radioOn;
  if (state.radioOn) {
    setDialogue(state, 'Radio', '\u266A ...dangdut crackles through the dusk, and somewhere a vendor shouts about fried bananas...\u266A');
  } else {
    setDialogue(state, 'Radio', 'Click. The dangdut stops. Even the radio knows tonight is the last night.');
  }
}

// Examine lines for hotspots that are not people. Each line is a small joke or
// a hint that moves the player toward the next puzzle stage.
export function examineHotspot(state, id) {
  switch (id) {
    case 'stove':
      setDialogue(state, 'Rani', state.stoveLit
        ? 'The old flame is awake. It only ever listens to matches and threats.'
        : 'Cold. The gas is out and the stove is judging me silently.');
      break;
    case 'kettle':
      setDialogue(state, 'Rani', !state.stoveLit
        ? 'The kettle sits there, full of cold water and colder ambition.'
        : state.waterBoiled
          ? 'It whistles like a tiny train. Water is ready — the cup is waiting.'
          : 'Warming up. Patience, kettle. Patience.');
      break;
    case 'sugar':
      setDialogue(state, 'Rani', state.sugarAdded
        ? 'Empty jar, full cup. Somewhere Mochi is pretending to be innocent.'
        : 'Empty. Mochi knocked the sugar over, and the cat union refuses to comment.');
      break;
    case 'cup':
      setDialogue(state, 'Rani', state.sugarAdded
        ? 'Dark, sweet, steaming. Bu Ratna\u2019s usual, exactly right.'
        : state.cupFilled
          ? 'Black kopi, no sugar yet. Bu Ratna would notice. She notices everything.'
          : 'A tin cup, chipped at the rim. Thirty years of kopi and gossip.');
      break;
    case 'bus':
      setDialogue(state, 'Rani', 'The nine o\u2019clock bus. If it leaves before Bu Ratna drinks, tonight was for nothing.');
      break;
    default:
      setDialogue(state, 'Rani', 'Nice. Very... object-shaped.');
      break;
  }
}
