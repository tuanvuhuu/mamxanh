/**
 * Bộ phát nhạc Noel hộp nhạc dịu nhẹ bằng Web Audio API (không cần file MP3 ngoài).
 * Gồm 2 giai điệu: Jingle Bells & We Wish You a Merry Christmas.
 */

const NOTES = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

// [note, beats]
const MELODY = [
  // Jingle Bells chorus
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
  // We Wish You a Merry Christmas
  ['D5', 1], ['G5', 1], ['G5', 0.5], ['A4', 0.5], ['G5', 0.5], ['F5', 0.5],
  ['E5', 1], ['E5', 1], ['E5', 1],
  ['A4', 1], ['D5', 1], ['D5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5],
  ['B4', 1], ['G4', 1], ['G4', 1],
  ['C5', 1], ['D5', 1], ['E5', 1], ['D5', 1], ['B4', 1], ['G4', 2],
];

let ctx = null;
let timerId = null;
let stepIdx = 0;
let playing = false;

function playBellNote(freq, durationSec) {
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.18, durationSec * 0.92));

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec);
}

function scheduleNext() {
  if (!playing) return;
  const [note, beats] = MELODY[stepIdx % MELODY.length];
  stepIdx += 1;
  const ms = beats * 360;
  const freq = NOTES[note];
  if (freq) {
    playBellNote(freq, ms / 1000);
  }
  timerId = window.setTimeout(scheduleNext, ms);
}

export function startNoelMusic() {
  if (playing) return true;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  if (!ctx) {
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  playing = true;
  scheduleNext();
  return true;
}

export function stopNoelMusic() {
  playing = false;
  if (timerId) {
    window.clearTimeout(timerId);
    timerId = null;
  }
}

export function isNoelMusicPlaying() {
  return playing;
}
