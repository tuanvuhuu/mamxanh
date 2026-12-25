/**
 * Playlist nhạc Noel hộp nhạc dịu nhẹ bằng Web Audio API (không phụ thuộc file ngoài).
 */

const NOTES = {
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

export const NOEL_PLAYLIST = [
  {
    id: 'jingle-bells',
    title: 'Jingle Bells',
    tempoMs: 340,
    notes: [
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
    ],
  },
  {
    id: 'we-wish',
    title: 'We Wish You a Merry Christmas',
    tempoMs: 370,
    notes: [
      ['D4', 1], ['G4', 1], ['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Fs4', 0.5],
      ['E4', 1], ['E4', 1], ['E4', 1],
      ['E4', 1], ['A4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5],
      ['Fs4', 1], ['D4', 1], ['D4', 1],
      ['D4', 1], ['B4', 1], ['B4', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5],
      ['G4', 1], ['E4', 1], ['D4', 0.5], ['D4', 0.5],
      ['E4', 1], ['A4', 1], ['Fs4', 1], ['G4', 3],
    ],
  },
  {
    id: 'silent-night',
    title: 'Silent Night (Đêm Thánh Vô Cùng)',
    tempoMs: 430,
    notes: [
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['B4', 3],
      ['C5', 2], ['C5', 1], ['G4', 3],
      ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1],
      ['C5', 3], ['E5', 3],
      ['C5', 1.5], ['G4', 0.5], ['E4', 1], ['G4', 1.5], ['F4', 0.5], ['D4', 1], ['C4', 4],
    ],
  },
  {
    id: 'deck-the-halls',
    title: 'Deck the Halls',
    tempoMs: 330,
    notes: [
      ['G5', 1.5], ['F5', 0.5], ['E5', 1], ['D5', 1],
      ['C5', 1], ['D5', 1], ['E5', 1], ['C5', 1],
      ['D5', 0.5], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5], ['D5', 0.5],
      ['C5', 1], ['B4', 1], ['C5', 2],
      ['G5', 1.5], ['F5', 0.5], ['E5', 1], ['D5', 1],
      ['C5', 1], ['D5', 1], ['E5', 1], ['C5', 1],
      ['D5', 0.5], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5], ['D5', 0.5],
      ['C5', 1], ['B4', 1], ['C5', 2],
    ],
  },
  {
    id: 'joy-to-the-world',
    title: 'Joy to the World',
    tempoMs: 360,
    notes: [
      ['C5', 2], ['B4', 1.5], ['A4', 0.5], ['G4', 2.5], ['F4', 0.5],
      ['E4', 2], ['D4', 2], ['C4', 3], ['G4', 1],
      ['A4', 3], ['A4', 1], ['B4', 3], ['B4', 1], ['C5', 3],
      ['C5', 1], ['C5', 1], ['B4', 1], ['A4', 1], ['G4', 1], ['G4', 1.5], ['F4', 0.5], ['E4', 1],
      ['C5', 1], ['C5', 1], ['B4', 1], ['A4', 1], ['G4', 1], ['G4', 1.5], ['F4', 0.5], ['E4', 1],
      ['E4', 1], ['E4', 1], ['E4', 1], ['E4', 0.5], ['F4', 0.5], ['G4', 2],
      ['D4', 1], ['D4', 1], ['D4', 1], ['D4', 0.5], ['E4', 0.5], ['F4', 2],
      ['E4', 0.5], ['D4', 0.5], ['C4', 1], ['C5', 2], ['A4', 1], ['G4', 1.5], ['F4', 0.5], ['E4', 1], ['F4', 1], ['E4', 1], ['D4', 1], ['C4', 3],
    ],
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

function playBellNote(freq, durationSec) {
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.075, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.18, durationSec * 0.92));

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
  const [note, beats] = curTrack.notes[noteIdx];
  noteIdx += 1;
  const ms = beats * curTrack.tempoMs;
  const freq = NOTES[note];
  if (freq) {
    playBellNote(freq, ms / 1000);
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
