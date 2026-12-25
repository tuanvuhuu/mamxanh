/**
 * Playlist nhạc Noel hộp nhạc đầy đủ (Full Verse + Chorus + Hòa âm) bằng Web Audio API.
 */

const NOTES = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  Gs4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
};

// Mỗi nốt: [melodyNote, beats, optionalBassNote]
const JINGLE_VERSE = [
  ['G4', 1, 'C4'], ['E5', 1], ['D5', 1], ['C5', 1],
  ['G4', 3, 'C4'], ['G4', 0.5], ['G4', 0.5],
  ['G4', 1, 'C4'], ['E5', 1], ['D5', 1], ['C5', 1],
  ['A4', 4, 'F3'],
  ['A4', 1, 'F3'], ['F5', 1], ['E5', 1], ['D5', 1],
  ['B4', 4, 'G3'],
  ['G5', 1, 'G3'], ['G5', 1], ['F5', 1], ['D5', 1],
  ['E5', 4, 'C4'],
  ['G4', 1, 'C4'], ['E5', 1], ['D5', 1], ['C5', 1],
  ['G4', 4, 'C4'],
  ['G4', 1, 'C4'], ['E5', 1], ['D5', 1], ['C5', 1],
  ['A4', 4, 'F3'],
  ['A4', 1, 'F3'], ['F5', 1], ['E5', 1], ['D5', 1],
  ['G5', 1, 'G3'], ['G5', 1], ['G5', 1], ['G5', 1],
  ['A5', 1, 'D4'], ['G5', 1], ['F5', 1], ['D5', 1],
  ['C5', 4, 'C4'],
];

const JINGLE_CHORUS = [
  ['E5', 1, 'C4'], ['E5', 1], ['E5', 2],
  ['E5', 1, 'C4'], ['E5', 1], ['E5', 2],
  ['E5', 1, 'C4'], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4, 'E4'],
  ['F5', 1, 'F3'], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1, 'C4'], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1, 'D4'], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2, 'G3'], ['G5', 2],
  ['E5', 1, 'C4'], ['E5', 1], ['E5', 2],
  ['E5', 1, 'C4'], ['E5', 1], ['E5', 2],
  ['E5', 1, 'C4'], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4, 'E4'],
  ['F5', 1, 'F3'], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1, 'C4'], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1, 'G3'], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4, 'C4'],
];

const SILENT_NIGHT_VERSE = [
  ['G4', 1.5, 'C4'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'G3'],
  ['G4', 1.5, 'C4'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'G3'],
  ['D5', 2, 'G3'], ['D5', 1], ['B4', 3, 'G3'],
  ['C5', 2, 'C4'], ['C5', 1], ['G4', 3, 'E3'],
  ['A4', 2, 'F3'], ['A4', 1], ['C5', 1.5, 'F3'], ['B4', 0.5], ['A4', 1],
  ['G4', 1.5, 'C4'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'G3'],
  ['A4', 2, 'F3'], ['A4', 1], ['C5', 1.5, 'F3'], ['B4', 0.5], ['A4', 1],
  ['G4', 1.5, 'C4'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'G3'],
  ['D5', 2, 'G3'], ['D5', 1], ['F5', 1.5, 'G3'], ['D5', 0.5], ['B4', 1],
  ['C5', 3, 'C4'], ['E5', 3, 'C4'],
  ['C5', 1.5, 'C4'], ['G4', 0.5], ['E4', 1], ['G4', 1.5, 'G3'], ['F4', 0.5], ['D4', 1], ['C4', 4, 'C3'],
];

const WE_WISH_FULL = [
  ['D4', 1, 'G3'], ['G4', 1, 'G3'], ['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Fs4', 0.5],
  ['E4', 1, 'C4'], ['E4', 1], ['E4', 1],
  ['E4', 1, 'A3'], ['A4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5],
  ['Fs4', 1, 'D4'], ['D4', 1], ['D4', 1],
  ['D4', 1, 'B3'], ['B4', 1], ['B4', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5],
  ['G4', 1, 'E4'], ['E4', 1], ['D4', 0.5], ['D4', 0.5],
  ['E4', 1, 'C4'], ['A4', 1, 'D4'], ['Fs4', 1], ['G4', 2, 'G3'],
  // Bridge ("Good tidings we bring...")
  ['D4', 1, 'G3'], ['G4', 1, 'G3'], ['G4', 1], ['G4', 1], ['Fs4', 2, 'D4'],
  ['Fs4', 1, 'D4'], ['G4', 1], ['Fs4', 1], ['E4', 1], ['D4', 2, 'G3'],
  ['A4', 1, 'D4'], ['B4', 1], ['A4', 1], ['G4', 1], ['D5', 1, 'G3'], ['D4', 1],
  ['D4', 0.5], ['D4', 0.5], ['E4', 1, 'C4'], ['A4', 1, 'D4'], ['Fs4', 1], ['G4', 3, 'G3'],
];

const DECK_THE_HALLS_FULL = [
  ['G5', 1.5, 'C4'], ['F5', 0.5], ['E5', 1], ['D5', 1],
  ['C5', 1, 'C4'], ['D5', 1], ['E5', 1], ['C5', 1],
  ['D5', 0.5, 'G3'], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5, 'C4'], ['D5', 0.5],
  ['C5', 1, 'G3'], ['B4', 1], ['C5', 2, 'C4'],
  ['G5', 1.5, 'C4'], ['F5', 0.5], ['E5', 1], ['D5', 1],
  ['C5', 1, 'C4'], ['D5', 1], ['E5', 1], ['C5', 1],
  ['D5', 0.5, 'G3'], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5, 'C4'], ['D5', 0.5],
  ['C5', 1, 'G3'], ['B4', 1], ['C5', 2, 'C4'],
  ['D5', 1.5, 'G3'], ['E5', 0.5], ['F5', 1], ['D5', 1],
  ['E5', 1.5, 'C4'], ['F5', 0.5], ['G5', 1], ['D5', 1],
  ['E5', 0.5, 'A3'], ['Fs5', 0.5], ['G5', 1], ['A5', 0.5, 'D4'], ['G5', 0.5], ['Fs5', 1],
  ['G5', 4, 'G3'],
  ['G5', 1.5, 'C4'], ['F5', 0.5], ['E5', 1], ['D5', 1],
  ['C5', 1, 'C4'], ['D5', 1], ['E5', 1], ['C5', 1],
  ['A5', 0.5, 'F3'], ['A5', 0.5], ['A5', 0.5], ['A5', 0.5], ['G5', 1.5, 'C4'], ['F5', 0.5],
  ['E5', 1, 'G3'], ['D5', 1], ['C5', 3, 'C4'],
];

const JOY_FULL = [
  ['C5', 2, 'C4'], ['B4', 1.5], ['A4', 0.5], ['G4', 2.5, 'G3'], ['F4', 0.5],
  ['E4', 2, 'C4'], ['D4', 2, 'G3'], ['C4', 3, 'C3'], ['G4', 1],
  ['A4', 3, 'F3'], ['A4', 1], ['B4', 3, 'G3'], ['B4', 1], ['C5', 3, 'C4'],
  ['C5', 1, 'C4'], ['C5', 1], ['B4', 1], ['A4', 1], ['G4', 1, 'G3'], ['G4', 1.5], ['F4', 0.5], ['E4', 1],
  ['C5', 1, 'C4'], ['C5', 1], ['B4', 1], ['A4', 1], ['G4', 1, 'G3'], ['G4', 1.5], ['F4', 0.5], ['E4', 1],
  ['E4', 1, 'C4'], ['E4', 1], ['E4', 1], ['E4', 0.5], ['F4', 0.5], ['G4', 2, 'G3'],
  ['D4', 1, 'G3'], ['D4', 1], ['D4', 1], ['D4', 0.5], ['E4', 0.5], ['F4', 2, 'G3'],
  ['E4', 0.5, 'C4'], ['D4', 0.5], ['C4', 1], ['C5', 2, 'C4'], ['A4', 1, 'F3'],
  ['G4', 1.5, 'G3'], ['F4', 0.5], ['E4', 1], ['F4', 1], ['E4', 1], ['D4', 1, 'G3'], ['C4', 4, 'C3'],
];

export const NOEL_PLAYLIST = [
  {
    id: 'jingle-bells',
    title: 'Jingle Bells (Full)',
    tempoMs: 330,
    notes: [...JINGLE_VERSE, ...JINGLE_CHORUS],
  },
  {
    id: 'silent-night',
    title: 'Silent Night (Full)',
    tempoMs: 420,
    notes: [...SILENT_NIGHT_VERSE, ...SILENT_NIGHT_VERSE],
  },
  {
    id: 'we-wish',
    title: 'We Wish You a Merry Christmas (Full)',
    tempoMs: 360,
    notes: [...WE_WISH_FULL, ...WE_WISH_FULL],
  },
  {
    id: 'deck-the-halls',
    title: 'Deck the Halls (Full)',
    tempoMs: 325,
    notes: [...DECK_THE_HALLS_FULL],
  },
  {
    id: 'joy-to-the-world',
    title: 'Joy to the World (Full)',
    tempoMs: 355,
    notes: [...JOY_FULL, ...JOY_FULL],
  },
];

let ctx = null;
let timerId = null;
let trackIdx = 0;
let noteIdx = 0;
let playing = false;
const listeners = new Set();

function notify() {
  const track = NOEL_PLAYLIST[trackIdx];
  listeners.forEach((fn) => fn(track, trackIdx));
}

function playTone(freq, durationSec, peakGain = 0.075, type = 'sine') {
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.2, durationSec * 0.94));

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec);
}

function scheduleNext() {
  if (!playing) return;
  const track = NOEL_PLAYLIST[trackIdx];
  if (noteIdx >= track.notes.length) {
    trackIdx = (trackIdx + 1) % NOEL_PLAYLIST.length;
    noteIdx = 0;
    notify();
  }
  const curTrack = NOEL_PLAYLIST[trackIdx];
  const [melody, beats, bass] = curTrack.notes[noteIdx];
  noteIdx += 1;
  const ms = beats * curTrack.tempoMs;
  const durSec = ms / 1000;

  if (melody && NOTES[melody]) {
    playTone(NOTES[melody], durSec, 0.072, 'sine');
  }
  if (bass && NOTES[bass]) {
    playTone(NOTES[bass], Math.max(0.55, durSec * 1.4), 0.032, 'triangle');
  }

  timerId = window.setTimeout(scheduleNext, ms);
}

export function startNoelMusic() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  if (!ctx) {
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  if (!playing) {
    playing = true;
    notify();
    scheduleNext();
  }
  return true;
}

export function stopNoelMusic() {
  playing = false;
  if (timerId) {
    window.clearTimeout(timerId);
    timerId = null;
  }
}

export function nextNoelTrack() {
  trackIdx = (trackIdx + 1) % NOEL_PLAYLIST.length;
  noteIdx = 0;
  notify();
  if (playing) {
    if (timerId) window.clearTimeout(timerId);
    scheduleNext();
  }
  return NOEL_PLAYLIST[trackIdx];
}

export function getCurrentNoelTrack() {
  return NOEL_PLAYLIST[trackIdx];
}

export function subscribeNoelTrack(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
