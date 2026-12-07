// Sound for "Last Kopi at Warung Senja": tiny synthesized effects with the
// Web Audio API, no audio files and no network. Everything is an oscillator
// envelope, created lazily on the first user gesture.
// One clear job: make the game answer back with sound.

export function createSfx(state) {
  let ctx = null;

  function audio() {
    if (state.muted) return null;
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') void ctx.resume();
      return ctx;
    } catch {
      return null;
    }
  }

  function tone(freq, dur, type, vol, slideTo) {
    const ac = audio();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, ac.currentTime);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + dur);
    gain.gain.setValueAtTime(vol || 0.08, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + dur);
  }

  return {
    // Short UI click.
    click() {
      tone(660, 0.07, 'triangle', 0.06);
    },
    // Using an item: a soft two-note confirm.
    use() {
      tone(520, 0.09, 'sine', 0.08);
      setTimeout(() => tone(780, 0.12, 'sine', 0.08), 90);
    },
    // Kettle whistle: rising sine.
    whistle() {
      tone(900, 0.5, 'sine', 0.05, 1600);
    },
    // Mochi's meow: a quick pitch bend.
    meow() {
      tone(700, 0.18, 'sawtooth', 0.03, 950);
    },
    // Pouring: filtered noise is overkill; a falling blip reads as a pour.
    pour() {
      tone(300, 0.35, 'sine', 0.05, 140);
    },
    // Ending chime: three warm notes.
    chime() {
      [523, 659, 784].forEach((f, i) => setTimeout(() => tone(f, 0.4, 'sine', 0.07), i * 140));
    },
  };
}
