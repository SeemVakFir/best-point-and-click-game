// Shared constants for "Last Kopi at Warung Senja": canvas size, hotspot geometry,
// palette, inventory item definitions and the puzzle chain's stage names.
// One clear job: the numbers every other module agrees on.

export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 720;

// Dusk palette for the painted warung scene.
export const PALETTE = {
  skyTop: '#3b2350',
  skyMid: '#b4503c',
  skyLow: '#f2a65a',
  sunCore: '#ffd98a',
  street: '#241a20',
  woodDark: '#4a2c1a',
  wood: '#6b4226',
  woodLight: '#8a5a33',
  counterTop: '#a4713f',
  wall: '#7a4a2b',
  bulbGlow: '#ffca6a',
  cream: '#f7e8c8',
  ink: '#241610',
  teal: '#2e6f6a',
};

// Hotspots the player can click. x/y/w/h are canvas pixels; shape is 'rect' or
// 'circle' (cx, cy, r). label is the cursor tooltip; verb is the default action.
export const HOTSPOTS = [
  { id: 'stove', label: 'Old gas stove', verb: 'Use', shape: 'rect', x: 372, y: 372, w: 168, h: 118 },
  { id: 'kettle', label: 'Kettle', verb: 'Use', shape: 'rect', x: 406, y: 300, w: 100, h: 78 },
  { id: 'sugar', label: 'Sugar jar', verb: 'Look', shape: 'rect', x: 600, y: 396, w: 76, h: 72 },
  { id: 'cup', label: 'Tin cup', verb: 'Use', shape: 'rect', x: 700, y: 404, w: 72, h: 64 },
  { id: 'cat', label: 'Mochi the cat', verb: 'Pet', shape: 'circle', cx: 905, cy: 428, r: 52 },
  { id: 'paktono', label: 'Pak Tono', verb: 'Talk', shape: 'rect', x: 480, y: 170, w: 150, h: 220 },
  { id: 'buratna', label: 'Bu Ratna', verb: 'Talk', shape: 'rect', x: 1000, y: 240, w: 170, h: 280 },
  { id: 'radio', label: 'Old radio', verb: 'Listen', shape: 'rect', x: 150, y: 372, w: 110, h: 66 },
  { id: 'bus', label: 'Bus stop sign', verb: 'Look', shape: 'rect', x: 60, y: 250, w: 90, h: 200 },
];

// Inventory items: id, short label, colour used to draw the item icon.
export const ITEM_DEFS = {
  matches: { id: 'matches', label: 'Matches', color: '#c0392b' },
  ticket: { id: 'ticket', label: 'Bus ticket', color: '#f7e8c8' },
  sugar: { id: 'sugar', label: 'Sugar cubes', color: '#ffffff' },
  coin: { id: 'coin', label: 'Old coin', color: '#ffd24a' },
  kopi: { id: 'kopi', label: 'Kopi tubruk', color: '#3a1f0d' },
};

// The puzzle chain, in story order: light the stove, boil the kettle, fill the
// cup, sweeten it, serve it. Each stage unlocks the next.
export const PUZZLE_STAGES = ['lightStove', 'boilWater', 'fillCup', 'sweeten', 'serve'];
