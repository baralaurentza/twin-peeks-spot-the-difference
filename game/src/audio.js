// Tiny WebAudio synth: every sound in Twin Peeks is generated live,
// so the game ships no audio files and loads nothing from the network.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

// One soft sine/triangle note with a quick decay envelope.
function tone(freq, { at = 0, dur = 0.18, type = 'sine', gain = 0.16 } = {}) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A satisfying two-note chime; pitch climbs with the find combo.
export function playFind(combo = 0) {
  const base = 660 * Math.pow(1.0595, Math.min(combo, 8));
  tone(base, { dur: 0.16, type: 'triangle', gain: 0.2 });
  tone(base * 1.5, { at: 0.07, dur: 0.24, type: 'triangle', gain: 0.18 });
  tone(base * 2, { at: 0.14, dur: 0.3, gain: 0.08 });
}

// Low buzz for a wrong tap.
export function playMiss() {
  tone(150, { dur: 0.22, type: 'sawtooth', gain: 0.07 });
  tone(112, { at: 0.05, dur: 0.26, type: 'sawtooth', gain: 0.06 });
}

// Sparkly arpeggio when a hint rings a difference.
export function playHint() {
  [880, 1174, 1568].forEach((f, i) => tone(f, { at: i * 0.08, dur: 0.22, gain: 0.1 }));
}

// Clock tick for the final ten seconds.
export function playTick() {
  tone(1050, { dur: 0.05, type: 'square', gain: 0.035 });
}

// Little fanfare for finishing a scene.
export function playWin() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
    tone(f, { at: i * 0.13, dur: 0.34, type: 'triangle', gain: 0.16 }));
}

// Descending line when time or hearts run out.
export function playLose() {
  [392, 330, 262, 196].forEach((f, i) =>
    tone(f, { at: i * 0.16, dur: 0.3, type: 'triangle', gain: 0.13 }));
}

// Soft click for buttons.
export function playClick() {
  tone(740, { dur: 0.07, type: 'triangle', gain: 0.08 });
}
