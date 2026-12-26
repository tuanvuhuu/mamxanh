/**
 * Playlist nhạc hộp nhạc không lời bằng Web Audio API, tự đổi theo Theme (Noel, Lunar New Year, Nature).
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
  Ds4: 311.13,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  Gs4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  Cs5: 554.37,
  D5: 587.33,
  Ds5: 622.25,
  E5: 659.25,
  F5: 698.46,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
};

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

// Lunar New Year / Spring melodies
const AULD_LANG_SYNE = [
  ['C4', 1, 'F3'], ['F4', 1.5, 'F3'], ['E4', 0.5], ['F4', 1], ['A4', 1, 'F3'],
  ['G4', 1.5, 'C4'], ['F4', 0.5], ['G4', 1], ['A4', 1, 'F3'],
  ['F4', 1.5, 'F3'], ['F4', 0.5], ['A4', 1], ['C5', 1, 'F3'], ['D5', 3, 'Bb4'],
  ['D5', 1, 'Bb4'], ['C5', 1.5, 'F3'], ['A4', 0.5], ['A4', 1], ['F4', 1, 'F3'],
  ['G4', 1.5, 'C4'], ['F4', 0.5], ['G4', 1], ['A4', 1, 'D4'],
  ['F4', 1.5, 'Bb4'], ['D4', 0.5], ['D4', 1], ['C4', 1, 'C4'], ['F4', 3, 'F3'],
];

const HAPPY_NEW_YEAR_MELODY = [
  ['E5', 1, 'C4'], ['D5', 1], ['C5', 2], ['G4', 1, 'G3'], ['C5', 1], ['E5', 2],
  ['D5', 1, 'G3'], ['C5', 1], ['B4', 2], ['G4', 2],
  ['A4', 1, 'F3'], ['B4', 1], ['C5', 1], ['D5', 1], ['E5', 2, 'C4'], ['C5', 2],
  ['D5', 1, 'G3'], ['E5', 1], ['D5', 2], ['C5', 2, 'C4'],
];

const VIVALDI_SPRING = [
  ['E4', 1, 'E3'], ['Gs4', 1], ['Gs4', 1], ['Gs4', 1], ['Fs4', 0.5], ['E4', 0.5], ['B4', 3, 'E3'],
  ['B4', 0.5], ['A4', 0.5], ['Gs4', 1], ['Gs4', 1], ['Gs4', 1], ['Fs4', 0.5], ['E4', 0.5], ['B4', 3, 'E3'],
  ['B4', 0.5], ['A4', 0.5], ['Gs4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 1], ['Gs4', 1], ['Fs4', 2, 'B3'],
  ['E4', 1, 'E3'], ['Gs4', 1], ['Gs4', 1], ['Gs4', 1], ['Fs4', 0.5], ['E4', 0.5], ['B4', 3, 'E3'],
];

const JASMINE_FLOWER = [
  ['E4', 1, 'C4'], ['E4', 0.5], ['G4', 0.5], ['A4', 0.5], ['C5', 0.5], ['C5', 0.5], ['A4', 0.5], ['G4', 1, 'G3'], ['G4', 0.5], ['A4', 0.5], ['G4', 2, 'C4'],
  ['E4', 1, 'C4'], ['E4', 0.5], ['G4', 0.5], ['A4', 0.5], ['C5', 0.5], ['C5', 0.5], ['A4', 0.5], ['G4', 1, 'G3'], ['G4', 0.5], ['A4', 0.5], ['G4', 2, 'C4'],
  ['G4', 1, 'C4'], ['G4', 1], ['G4', 1], ['E4', 0.5], ['G4', 0.5], ['A4', 1, 'F3'], ['A4', 1], ['G4', 2, 'C4'],
  ['E4', 1, 'C4'], ['D4', 0.5], ['E4', 0.5], ['G4', 1], ['E4', 0.5], ['D4', 0.5], ['C4', 1, 'G3'], ['D4', 1], ['C4', 2, 'C3'],
];

// Nature / Classical / Lullaby melodies
const TWINKLE_FULL = [
  ['C4', 1, 'C3'], ['C4', 1], ['G4', 1, 'G3'], ['G4', 1], ['A4', 1, 'F3'], ['A4', 1], ['G4', 2, 'C4'],
  ['F4', 1, 'F3'], ['F4', 1], ['E4', 1, 'C4'], ['E4', 1], ['D4', 1, 'G3'], ['D4', 1], ['C4', 2, 'C3'],
  ['G4', 1, 'G3'], ['G4', 1], ['F4', 1, 'F3'], ['F4', 1], ['E4', 1, 'C4'], ['E4', 1], ['D4', 2, 'G3'],
  ['G4', 1, 'G3'], ['G4', 1], ['F4', 1, 'F3'], ['F4', 1], ['E4', 1, 'C4'], ['E4', 1], ['D4', 2, 'G3'],
  ['C4', 1, 'C3'], ['C4', 1], ['G4', 1, 'G3'], ['G4', 1], ['A4', 1, 'F3'], ['A4', 1], ['G4', 2, 'C4'],
  ['F4', 1, 'F3'], ['F4', 1], ['E4', 1, 'C4'], ['E4', 1], ['D4', 1, 'G3'], ['D4', 1], ['C4', 3, 'C3'],
];

const BRAHMS_LULLABY = [
  ['E4', 0.5, 'C4'], ['E4', 0.5], ['G4', 2, 'C4'], ['E4', 0.5], ['E4', 0.5], ['G4', 2, 'C4'],
  ['E4', 0.5, 'C4'], ['G4', 0.5], ['C5', 1], ['B4', 1], ['A4', 1, 'F3'], ['A4', 1], ['G4', 1, 'G3'],
  ['D4', 0.5, 'G3'], ['E4', 0.5], ['F4', 1], ['D4', 1, 'G3'], ['D4', 0.5], ['E4', 0.5], ['F4', 2, 'G3'],
  ['D4', 0.5, 'G3'], ['F4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 1, 'C4'], ['B4', 1], ['C5', 2, 'C4'],
  ['C4', 0.5, 'F3'], ['C4', 0.5], ['C5', 2, 'F3'], ['A4', 0.5], ['F4', 0.5], ['G4', 2, 'C4'],
  ['E4', 0.5, 'C4'], ['C4', 0.5], ['F4', 1, 'G3'], ['E4', 1], ['D4', 1], ['C4', 3, 'C3'],
];

const CANON_IN_D = [
  ['Fs5', 2, 'D4'], ['E5', 2, 'A3'], ['D5', 2, 'B3'], ['Cs5', 2, 'Fs3'],
  ['B4', 2, 'G3'], ['A4', 2, 'D3'], ['B4', 2, 'G3'], ['Cs5', 2, 'A3'],
  ['D5', 1, 'D4'], ['Fs5', 1], ['A5', 1], ['G5', 1, 'A3'], ['Fs5', 1, 'B3'], ['D5', 1], ['Fs5', 1], ['E5', 1, 'Fs3'],
  ['D5', 1, 'G3'], ['B4', 1], ['D5', 1], ['A4', 1, 'D3'], ['G4', 1, 'G3'], ['B4', 1], ['A4', 1, 'A3'], ['G4', 1],
  ['D5', 3, 'D4'],
];

const FUR_ELISE = [
  ['E5', 0.5, 'A3'], ['Ds5', 0.5], ['E5', 0.5], ['Ds5', 0.5], ['E5', 0.5], ['B4', 0.5], ['D5', 0.5], ['C5', 0.5],
  ['A4', 1.5, 'A3'], ['C4', 0.5], ['E4', 0.5], ['A4', 0.5],
  ['B4', 1.5, 'E3'], ['E4', 0.5], ['Gs4', 0.5], ['B4', 0.5],
  ['C5', 1.5, 'A3'], ['E4', 0.5],
  ['E5', 0.5, 'A3'], ['Ds5', 0.5], ['E5', 0.5], ['Ds5', 0.5], ['E5', 0.5], ['B4', 0.5], ['D5', 0.5], ['C5', 0.5],
  ['A4', 1.5, 'A3'], ['C4', 0.5], ['E4', 0.5], ['A4', 0.5],
  ['B4', 1.5, 'E3'], ['E4', 0.5], ['C5', 0.5], ['B4', 0.5],
  ['A4', 2.5, 'A3'],
];

const MORNING_MOOD = [
  ['G4', 1, 'C4'], ['E4', 1], ['D4', 1], ['C4', 1, 'G3'], ['D4', 1], ['E4', 1],
  ['G4', 1, 'C4'], ['E4', 1], ['D4', 1], ['C4', 1, 'G3'], ['D4', 0.5], ['E4', 0.5], ['D4', 0.5], ['E4', 0.5],
  ['G4', 1, 'C4'], ['E4', 1], ['G4', 1], ['A4', 1, 'F3'], ['E4', 1], ['A4', 1],
  ['G4', 1, 'C4'], ['E4', 1], ['D4', 1], ['C4', 3, 'C3'],
];

const ODE_TO_JOY = [
  ['E4', 1, 'C4'], ['E4', 1], ['F4', 1], ['G4', 1],
  ['G4', 1, 'G3'], ['F4', 1], ['E4', 1], ['D4', 1],
  ['C4', 1, 'C4'], ['C4', 1], ['D4', 1], ['E4', 1],
  ['E4', 1.5, 'G3'], ['D4', 0.5], ['D4', 2, 'G3'],
  ['E4', 1, 'C4'], ['E4', 1], ['F4', 1], ['G4', 1],
  ['G4', 1, 'G3'], ['F4', 1], ['E4', 1], ['D4', 1],
  ['C4', 1, 'C4'], ['C4', 1], ['D4', 1], ['E4', 1],
  ['D4', 1.5, 'G3'], ['C4', 0.5], ['C4', 3, 'C3'],
];

export const THEME_PLAYLISTS = {
  noel: [
    { id: 'jingle-bells', title: 'Jingle Bells', cat: 'Christmas · Instrumental', tempoMs: 330, notes: [...JINGLE_VERSE, ...JINGLE_CHORUS] },
    { id: 'silent-night', title: 'Silent Night', cat: 'Christmas · Instrumental', tempoMs: 420, notes: [...SILENT_NIGHT_VERSE, ...SILENT_NIGHT_VERSE] },
    { id: 'we-wish', title: 'We Wish You a Merry Christmas', cat: 'Christmas · Instrumental', tempoMs: 360, notes: [...WE_WISH_FULL, ...WE_WISH_FULL] },
    { id: 'deck-the-halls', title: 'Deck the Halls', cat: 'Christmas · Instrumental', tempoMs: 325, notes: [...DECK_THE_HALLS_FULL] },
    { id: 'joy-to-the-world', title: 'Joy to the World', cat: 'Christmas · Instrumental', tempoMs: 355, notes: [...JOY_FULL, ...JOY_FULL] },
  ],
  lunar: [
    { id: 'happy-new-year', title: 'Happy New Year', cat: 'Lunar New Year · Instrumental', tempoMs: 390, notes: [...HAPPY_NEW_YEAR_MELODY, ...HAPPY_NEW_YEAR_MELODY] },
    { id: 'auld-lang-syne', title: 'Auld Lang Syne', cat: 'New Year · Instrumental', tempoMs: 410, notes: [...AULD_LANG_SYNE, ...AULD_LANG_SYNE] },
    { id: 'vivaldi-spring', title: 'The Four Seasons – Spring', cat: 'Spring · Classical', tempoMs: 340, notes: [...VIVALDI_SPRING, ...VIVALDI_SPRING] },
    { id: 'jasmine-flower', title: 'Jasmine Flower (Mo Li Hua)', cat: 'Festive · Instrumental', tempoMs: 380, notes: [...JASMINE_FLOWER, ...JASMINE_FLOWER] },
    { id: 'ode-to-joy-ny', title: 'Ode to Joy', cat: 'Festive · Classical', tempoMs: 360, notes: [...ODE_TO_JOY, ...ODE_TO_JOY] },
  ],
  nature: [
    { id: 'morning-mood', title: 'Morning Mood (Grieg)', cat: 'Nature · Sunrise', tempoMs: 410, notes: [...MORNING_MOOD, ...MORNING_MOOD] },
    { id: 'canon-in-d', title: 'Canon in D (Pachelbel)', cat: 'Nature · Classical', tempoMs: 420, notes: [...CANON_IN_D, ...CANON_IN_D] },
    { id: 'twinkle', title: 'Twinkle Twinkle Little Star', cat: 'Nature · Lullaby', tempoMs: 400, notes: [...TWINKLE_FULL, ...TWINKLE_FULL] },
    { id: 'brahms-lullaby', title: "Brahms' Lullaby", cat: 'Nature · Lullaby', tempoMs: 430, notes: [...BRAHMS_LULLABY, ...BRAHMS_LULLABY] },
    { id: 'fur-elise', title: 'Für Elise (Beethoven)', cat: 'Nature · Classical', tempoMs: 390, notes: [...FUR_ELISE, ...FUR_ELISE] },
  ],
};

let ctx = null;
let timerId = null;
let currentTheme = 'noel';
let trackIdx = 0;
let noteIdx = 0;
let playing = false;
let masterVolume = 0.7;
let shuffle = false;
let repeatOne = false;
const listeners = new Set();

function activeList() {
  return THEME_PLAYLISTS[currentTheme] || THEME_PLAYLISTS.noel;
}

function notify() {
  const playlist = activeList();
  const safeIdx = trackIdx < playlist.length ? trackIdx : 0;
  const track = playlist[safeIdx];
  listeners.forEach((fn) =>
    fn({
      theme: currentTheme,
      playlist,
      track,
      trackIdx: safeIdx,
      playing,
      volume: masterVolume,
      shuffle,
      repeatOne,
    })
  );
}

function playTone(freq, durationSec, baseGain, type = 'sine') {
  if (!ctx || ctx.state !== 'running' || masterVolume <= 0.01) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const peak = Math.max(0.002, baseGain * masterVolume);

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.2, durationSec * 0.94));

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec);
}

function scheduleNext() {
  if (!playing) return;
  const list = activeList();
  if (trackIdx >= list.length) trackIdx = 0;
  const track = list[trackIdx];
  if (noteIdx >= track.notes.length) {
    if (!repeatOne) {
      if (shuffle && list.length > 1) {
        let next = trackIdx;
        while (next === trackIdx) {
          next = Math.floor(Math.random() * list.length);
        }
        trackIdx = next;
      } else {
        trackIdx = (trackIdx + 1) % list.length;
      }
    }
    noteIdx = 0;
    notify();
  }
  const curTrack = list[trackIdx];
  const [melody, beats, bass] = curTrack.notes[noteIdx];
  noteIdx += 1;
  const ms = beats * curTrack.tempoMs;
  const durSec = ms / 1000;

  if (melody && NOTES[melody]) {
    playTone(NOTES[melody], durSec, 0.09, 'sine');
  }
  if (bass && NOTES[bass]) {
    playTone(NOTES[bass], Math.max(0.55, durSec * 1.4), 0.04, 'triangle');
  }

  timerId = window.setTimeout(scheduleNext, ms);
}

export function setMusicTheme(theme) {
  const mapped = THEME_PLAYLISTS[theme] ? theme : 'nature';
  if (mapped === currentTheme) return;
  currentTheme = mapped;
  trackIdx = 0;
  noteIdx = 0;
  notify();
  if (playing) {
    if (timerId) window.clearTimeout(timerId);
    scheduleNext();
  }
}

export function startNoelMusic() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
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
  notify();
}

export function playNoelTrack(index) {
  const list = activeList();
  trackIdx = ((index % list.length) + list.length) % list.length;
  noteIdx = 0;
  if (timerId) window.clearTimeout(timerId);
  startNoelMusic();
  notify();
  scheduleNext();
  return list[trackIdx];
}

export function nextNoelTrack() {
  const list = activeList();
  const next = shuffle && list.length > 1
    ? (trackIdx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length
    : (trackIdx + 1) % list.length;
  return playNoelTrack(next);
}

export function prevNoelTrack() {
  return playNoelTrack(trackIdx - 1);
}

export function setNoelVolume(v) {
  masterVolume = Math.max(0, Math.min(1, Number(v)));
  notify();
}

export function toggleNoelShuffle() {
  shuffle = !shuffle;
  notify();
  return shuffle;
}

export function toggleNoelRepeatOne() {
  repeatOne = !repeatOne;
  notify();
  return repeatOne;
}

export function getNoelPlayerState() {
  const playlist = activeList();
  const safeIdx = trackIdx < playlist.length ? trackIdx : 0;
  return {
    theme: currentTheme,
    playlist,
    track: playlist[safeIdx],
    trackIdx: safeIdx,
    playing,
    volume: masterVolume,
    shuffle,
    repeatOne,
  };
}

export function subscribeNoelTrack(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
