/**
 * Playlist nhạc hộp nhạc không lời (Web Audio API) với giai điệu chuẩn xác cho từng bài.
 */

const NOTES = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, Cs4: 277.18, D4: 293.66, Ds4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99,
  G4: 392.0, Gs4: 415.3, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, Cs5: 554.37, D5: 587.33, Ds5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99,
  G5: 783.99, A5: 880.0,
};

// --- NOEL MELODIES (CHUẨN GIAI ĐIỆU TỪNG BÀI) ---
const M_JINGLE = [
  ['G4', 1, 'C4'], ['E5', 1], ['D5', 1], ['C5', 1], ['G4', 3, 'C4'], ['G4', 0.5], ['G4', 0.5],
  ['G4', 1, 'C4'], ['E5', 1], ['D5', 1], ['C5', 1], ['A4', 4, 'F4'],
  ['A4', 1, 'F4'], ['F5', 1], ['E5', 1], ['D5', 1], ['B4', 4, 'G4'],
  ['G5', 1, 'G4'], ['G5', 1], ['F5', 1], ['D5', 1], ['E5', 4, 'C4'],
  ['E5', 1, 'C4'], ['E5', 1], ['E5', 2], ['E5', 1, 'C4'], ['E5', 1], ['E5', 2],
  ['E5', 1, 'C4'], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4, 'C4'],
  ['F5', 1, 'F4'], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1, 'C4'], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1, 'G4'], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4, 'C4'],
];

const M_SILENT = [
  ['G4', 1.5, 'C4'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'C4'],
  ['G4', 1.5, 'C4'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'C4'],
  ['D5', 2, 'G4'], ['D5', 1], ['B4', 3, 'G4'], ['C5', 2, 'C4'], ['C5', 1], ['G4', 3, 'C4'],
  ['A4', 2, 'F4'], ['A4', 1], ['C5', 1.5, 'F4'], ['B4', 0.5], ['A4', 1],
  ['G4', 1.5, 'C4'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'C4'],
  ['D5', 2, 'G4'], ['D5', 1], ['F5', 1.5, 'G4'], ['D5', 0.5], ['B4', 1], ['C5', 3, 'C4'], ['E5', 3, 'C4'],
  ['C5', 1.5, 'C4'], ['G4', 0.5], ['E4', 1], ['G4', 1.5, 'G4'], ['F4', 0.5], ['D4', 1], ['C4', 4, 'C4'],
];

const M_WE_WISH = [
  ['D4', 1, 'G4'], ['G4', 1, 'G4'], ['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Fs4', 0.5], ['E4', 1, 'C4'], ['E4', 1], ['E4', 1],
  ['E4', 1, 'A4'], ['A4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Fs4', 1, 'D4'], ['D4', 1], ['D4', 1],
  ['D4', 1, 'B4'], ['B4', 1], ['B4', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 1, 'E4'], ['E4', 1], ['D4', 0.5], ['D4', 0.5],
  ['E4', 1, 'C4'], ['A4', 1, 'D4'], ['Fs4', 1], ['G4', 3, 'G4'],
];

const M_DECK = [
  ['G5', 1.5, 'C4'], ['F5', 0.5], ['E5', 1], ['D5', 1], ['C5', 1, 'C4'], ['D5', 1], ['E5', 1], ['C5', 1],
  ['D5', 0.5, 'G4'], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5, 'C4'], ['D5', 0.5], ['C5', 1, 'G4'], ['B4', 1], ['C5', 2, 'C4'],
  ['D5', 1.5, 'G4'], ['E5', 0.5], ['F5', 1], ['D5', 1], ['E5', 1.5, 'C4'], ['F5', 0.5], ['G5', 1], ['D5', 1],
  ['E5', 0.5, 'A4'], ['Fs5', 0.5], ['G5', 1], ['A5', 0.5, 'D4'], ['G5', 0.5], ['Fs5', 1], ['G5', 4, 'G4'],
];

const M_JOY = [
  ['C5', 2, 'C4'], ['B4', 1.5], ['A4', 0.5], ['G4', 2.5, 'G4'], ['F4', 0.5], ['E4', 2, 'C4'], ['D4', 2, 'G4'], ['C4', 3, 'C4'], ['G4', 1],
  ['A4', 3, 'F4'], ['A4', 1], ['B4', 3, 'G4'], ['B4', 1], ['C5', 3, 'C4'],
  ['C5', 1, 'C4'], ['C5', 1], ['B4', 1], ['A4', 1], ['G4', 1, 'G4'], ['G4', 1.5], ['F4', 0.5], ['E4', 1],
  ['G4', 1.5, 'G4'], ['F4', 0.5], ['E4', 1], ['F4', 1], ['E4', 1], ['D4', 1, 'G4'], ['C4', 4, 'C4'],
];

const M_TANNENBAUM = [
  ['C4', 1, 'F4'], ['F4', 1.5, 'F4'], ['F4', 0.5], ['F4', 2], ['G4', 1, 'C4'], ['A4', 1.5, 'F4'], ['A4', 0.5], ['A4', 2],
  ['A4', 0.5, 'F4'], ['G4', 0.5], ['A4', 1], ['Bb4', 1, 'Bb4'], ['E4', 1, 'C4'], ['G4', 1], ['F4', 3, 'F4'],
  ['C5', 0.5, 'F4'], ['C5', 0.5], ['A4', 1], ['D5', 2, 'Bb4'], ['C5', 0.5, 'C4'], ['C5', 0.5], ['Bb4', 1], ['Bb4', 2, 'G4'],
  ['Bb4', 0.5, 'C4'], ['Bb4', 0.5], ['G4', 1], ['C5', 2, 'C4'], ['Bb4', 0.5], ['Bb4', 0.5], ['A4', 1], ['A4', 2, 'F4'],
];

const M_FIRST_NOEL = [
  ['E4', 0.5, 'C4'], ['D4', 0.5], ['C4', 1.5, 'C4'], ['D4', 0.5], ['E4', 0.5], ['F4', 0.5], ['G4', 2, 'G4'],
  ['A4', 0.5, 'F4'], ['B4', 0.5], ['C5', 1, 'C4'], ['B4', 1], ['A4', 1], ['G4', 2, 'G4'],
  ['A4', 0.5, 'F4'], ['B4', 0.5], ['C5', 1, 'C4'], ['B4', 1], ['A4', 1], ['G4', 1, 'G4'], ['A4', 1], ['B4', 1], ['C5', 1, 'C4'], ['G4', 1], ['F4', 1], ['E4', 3, 'C4'],
];

const M_GREENSLEEVES = [
  ['A4', 1, 'A4'], ['C5', 2, 'A4'], ['D5', 1], ['E5', 1.5, 'C4'], ['F5', 0.5], ['E5', 1], ['D5', 2, 'G4'], ['B4', 1],
  ['G4', 1.5, 'G4'], ['A4', 0.5], ['B4', 1], ['C5', 2, 'A4'], ['A4', 1], ['A4', 1.5, 'E4'], ['Gs4', 0.5], ['A4', 1], ['B4', 2, 'E4'], ['Gs4', 1], ['E4', 2, 'E4'],
  ['G5', 3, 'C4'], ['G5', 1.5, 'G4'], ['Fs5', 0.5], ['E5', 1], ['D5', 2, 'G4'], ['B4', 1], ['G4', 1.5, 'G4'], ['A4', 0.5], ['B4', 1], ['C5', 1.5, 'A4'], ['B4', 0.5], ['A4', 1], ['Gs4', 1.5, 'E4'], ['Fs4', 0.5], ['Gs4', 1], ['A4', 3, 'A4'],
];

const M_HARK = [
  ['G4', 1, 'G4'], ['C5', 1, 'C4'], ['C5', 1.5], ['B4', 0.5], ['C5', 1, 'C4'], ['E5', 1], ['E5', 1, 'G4'], ['D5', 1],
  ['G5', 1, 'G4'], ['G5', 1], ['G5', 1.5], ['F5', 0.5], ['E5', 1, 'C4'], ['D5', 1, 'G4'], ['E5', 2, 'C4'],
  ['G4', 1, 'G4'], ['C5', 1, 'C4'], ['C5', 1.5], ['B4', 0.5], ['C5', 1, 'C4'], ['E5', 1], ['E5', 1, 'G4'], ['D5', 1],
  ['G5', 1, 'G4'], ['D5', 1], ['D5', 1.5, 'D4'], ['B4', 0.5], ['B4', 1, 'G4'], ['A4', 1, 'D4'], ['G4', 2, 'G4'],
];

const M_ADESTE = [
  ['C5', 1, 'C4'], ['C5', 2, 'C4'], ['G4', 1, 'G4'], ['C5', 1, 'C4'], ['D5', 2, 'G4'], ['G4', 2, 'G4'],
  ['E5', 1, 'C4'], ['D5', 1], ['E5', 1], ['F5', 1, 'F4'], ['E5', 2, 'C4'], ['D5', 2, 'G4'],
  ['C5', 1, 'C4'], ['C5', 2, 'A4'], ['B4', 1, 'E4'], ['A4', 1, 'F4'], ['B4', 1, 'G4'], ['C5', 1, 'C4'], ['D5', 1], ['E5', 1], ['B4', 2, 'G4'], ['A4', 1.5, 'D4'], ['G4', 0.5], ['G4', 3, 'G4'],
];

const M_ANGELS = [
  ['B4', 1, 'G4'], ['B4', 1], ['B4', 1], ['D5', 1.5, 'G4'], ['C5', 0.5], ['B4', 1], ['B4', 1, 'G4'], ['A4', 1], ['B4', 1], ['D5', 1.5, 'G4'], ['B4', 0.5], ['A4', 2, 'D4'],
  ['D5', 1, 'G4'], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5], ['C5', 1, 'C4'], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5], ['B4', 1, 'G4'], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5], ['A4', 2, 'D4'],
  ['G4', 1, 'G4'], ['A4', 1], ['B4', 1, 'G4'], ['C5', 1, 'C4'], ['B4', 2, 'G4'], ['A4', 2, 'D4'], ['G4', 3, 'G4'],
];

const M_AWAY_MANGER = [
  ['G4', 1, 'C4'], ['C5', 1, 'C4'], ['C5', 1], ['D5', 1, 'G4'], ['C5', 1], ['B4', 1], ['A4', 1, 'F4'], ['A4', 1], ['G4', 1, 'C4'],
  ['F4', 1, 'F4'], ['G4', 1], ['A4', 1], ['G4', 1, 'C4'], ['E4', 1], ['C4', 1], ['D4', 2, 'G4'], ['E4', 1], ['D4', 3, 'G4'],
  ['G4', 1, 'C4'], ['C5', 1, 'C4'], ['C5', 1], ['D5', 1, 'G4'], ['C5', 1], ['B4', 1], ['A4', 1, 'F4'], ['A4', 1], ['G4', 1, 'C4'],
  ['F4', 1, 'F4'], ['E4', 1], ['D4', 1], ['C4', 3, 'C4'],
];

const M_WENCESLAS = [
  ['C5', 1, 'C4'], ['C5', 1], ['C5', 1], ['D5', 1, 'G4'], ['C5', 1, 'C4'], ['C5', 1], ['G4', 2, 'G4'],
  ['A4', 1, 'F4'], ['G4', 1, 'C4'], ['A4', 1, 'F4'], ['B4', 1, 'G4'], ['C5', 2, 'C4'], ['C5', 2, 'C4'],
  ['G5', 1, 'C4'], ['F5', 1, 'F4'], ['E5', 1, 'C4'], ['D5', 1, 'G4'], ['E5', 1, 'C4'], ['D5', 1, 'G4'], ['C5', 2, 'C4'],
  ['A4', 1, 'F4'], ['G4', 1, 'C4'], ['A4', 1, 'F4'], ['B4', 1, 'G4'], ['C5', 2, 'C4'], ['C5', 2, 'C4'],
];

const M_GOD_REST = [
  ['E4', 1, 'E4'], ['E4', 1], ['B4', 1, 'E4'], ['B4', 1], ['A4', 1, 'A4'], ['G4', 1, 'E4'], ['Fs4', 1, 'B4'], ['E4', 1, 'E4'],
  ['D4', 1, 'G4'], ['E4', 1, 'E4'], ['Fs4', 1, 'B4'], ['G4', 1, 'E4'], ['A4', 1, 'A4'], ['B4', 3, 'B4'],
  ['C5', 1, 'C4'], ['D5', 1, 'G4'], ['B4', 1, 'G4'], ['A4', 1, 'D4'], ['G4', 1, 'E4'], ['Fs4', 1, 'B4'], ['E4', 2, 'E4'],
  ['G4', 1, 'E4'], ['Fs4', 1, 'B4'], ['E4', 1, 'E4'], ['A4', 1, 'A4'], ['G4', 1, 'E4'], ['A4', 1], ['B4', 2, 'B4'], ['E4', 3, 'E4'],
];

const M_MIDNIGHT_CLEAR = [
  ['G4', 1, 'C4'], ['E5', 2, 'C4'], ['B4', 1], ['D5', 1, 'G4'], ['C5', 1], ['A4', 1, 'F4'], ['G4', 2, 'C4'],
  ['A4', 1, 'F4'], ['B4', 1], ['C5', 1, 'C4'], ['D5', 1], ['E5', 1], ['D5', 3, 'G4'],
  ['G4', 1, 'C4'], ['E5', 2, 'C4'], ['B4', 1], ['D5', 1, 'G4'], ['C5', 1], ['A4', 1, 'F4'], ['G4', 2, 'C4'],
  ['A4', 1, 'F4'], ['A4', 1], ['B4', 1, 'G4'], ['C5', 1], ['D5', 1], ['C5', 3, 'C4'],
];

const M_BETHLEHEM = [
  ['E4', 1, 'C4'], ['E4', 1], ['E4', 1], ['Ds4', 1], ['E4', 1, 'C4'], ['G4', 1], ['F4', 1, 'F4'], ['A4', 1],
  ['C4', 1, 'C4'], ['D4', 1], ['E4', 1], ['F4', 1], ['E4', 2, 'C4'], ['E4', 2],
  ['E4', 1, 'C4'], ['E4', 1], ['A4', 1, 'A4'], ['G4', 1], ['F4', 1, 'F4'], ['E4', 1], ['D4', 2, 'G4'],
  ['C4', 1, 'C4'], ['D4', 1], ['E4', 1], ['G4', 1], ['F4', 1, 'G4'], ['D4', 1], ['C4', 3, 'C4'],
];

const M_HOUSETOP = [
  ['G4', 1, 'C4'], ['G4', 1], ['A4', 1, 'F4'], ['G4', 1], ['E4', 1, 'C4'], ['G4', 1], ['E4', 2, 'C4'],
  ['F4', 1, 'F4'], ['F4', 1], ['G4', 1, 'G4'], ['F4', 1], ['E4', 1, 'C4'], ['G4', 1], ['G4', 2, 'C4'],
  ['C5', 1, 'C4'], ['C5', 1], ['D5', 1, 'G4'], ['C5', 1], ['A4', 1, 'F4'], ['G4', 1], ['E4', 2, 'C4'],
  ['F4', 1, 'F4'], ['G4', 1], ['A4', 1, 'F4'], ['G4', 1], ['E4', 1, 'C4'], ['D4', 1, 'G4'], ['C4', 3, 'C4'],
];

const M_JOLLY_NICK = [
  ['B4', 1, 'G4'], ['B4', 1], ['B4', 1], ['B4', 1], ['A4', 1, 'D4'], ['A4', 1], ['A4', 2, 'D4'],
  ['G4', 1, 'G4'], ['G4', 1], ['G4', 1], ['G4', 1], ['B4', 3, 'G4'], ['B4', 1],
  ['C5', 1, 'C4'], ['C5', 1], ['C5', 1], ['C5', 1], ['B4', 1, 'G4'], ['B4', 1], ['B4', 2, 'G4'],
  ['A4', 1, 'D4'], ['A4', 1], ['B4', 1], ['A4', 1], ['G4', 3, 'G4'],
];

const M_FROSTY = [
  ['G4', 2, 'C4'], ['E4', 1.5, 'C4'], ['F4', 0.5], ['G4', 1, 'C4'], ['C5', 2, 'C4'], ['B4', 0.5], ['C5', 0.5], ['D5', 1, 'G4'], ['C5', 1], ['B4', 1], ['A4', 1, 'F4'], ['G4', 3, 'C4'],
  ['B4', 0.5], ['C5', 0.5], ['D5', 1, 'G4'], ['C5', 1], ['B4', 1], ['A4', 1, 'F4'], ['A4', 1], ['G4', 1, 'C4'], ['C5', 1], ['E4', 1, 'C4'], ['G4', 1], ['A4', 1, 'F4'], ['G4', 1, 'G4'], ['F4', 1], ['E4', 1], ['D4', 1, 'G4'], ['C4', 3, 'C4'],
];

const M_RUDOLPH = [
  ['G4', 0.5, 'C4'], ['A4', 1], ['G4', 0.5], ['E4', 1], ['C5', 1, 'C4'], ['A4', 1], ['G4', 3, 'C4'],
  ['G4', 0.5, 'C4'], ['A4', 0.5], ['G4', 0.5], ['A4', 0.5], ['G4', 1], ['C5', 1], ['B4', 4, 'G4'],
  ['F4', 0.5, 'G4'], ['G4', 1], ['F4', 0.5], ['D4', 1], ['B4', 1, 'G4'], ['A4', 1], ['G4', 3, 'G4'],
  ['G4', 0.5, 'G4'], ['A4', 0.5], ['G4', 0.5], ['A4', 0.5], ['G4', 1], ['A4', 1], ['E4', 4, 'C4'],
];

// --- LUNAR NEW YEAR & SPRING MELODIES ---
const M_AULD = [
  ['C4', 1, 'F4'], ['F4', 1.5, 'F4'], ['E4', 0.5], ['F4', 1], ['A4', 1, 'F4'], ['G4', 1.5, 'C4'], ['F4', 0.5], ['G4', 1], ['A4', 1, 'F4'],
  ['F4', 1.5, 'F4'], ['F4', 0.5], ['A4', 1], ['C5', 1, 'F4'], ['D5', 3, 'Bb4'],
  ['D5', 1, 'Bb4'], ['C5', 1.5, 'F4'], ['A4', 0.5], ['A4', 1], ['F4', 1, 'F4'], ['G4', 1.5, 'C4'], ['F4', 0.5], ['G4', 1], ['A4', 1, 'D4'], ['F4', 1.5, 'Bb4'], ['D4', 0.5], ['D4', 1], ['C4', 1, 'C4'], ['F4', 3, 'F4'],
];

const M_HAPPY_NY = [
  ['E5', 1, 'C4'], ['D5', 1], ['C5', 2], ['G4', 1, 'G4'], ['C5', 1], ['E5', 2], ['D5', 1, 'G4'], ['C5', 1], ['B4', 2], ['G4', 2],
  ['A4', 1, 'F4'], ['B4', 1], ['C5', 1], ['D5', 1], ['E5', 2, 'C4'], ['C5', 2], ['D5', 1, 'G4'], ['E5', 1], ['D5', 2], ['C5', 2, 'C4'],
];

const M_SPRING = [
  ['E4', 1, 'E4'], ['Gs4', 1], ['Gs4', 1], ['Gs4', 1], ['Fs4', 0.5], ['E4', 0.5], ['B4', 3, 'E4'],
  ['B4', 0.5], ['A4', 0.5], ['Gs4', 1], ['Gs4', 1], ['Gs4', 1], ['Fs4', 0.5], ['E4', 0.5], ['B4', 3, 'E4'],
  ['B4', 0.5], ['A4', 0.5], ['Gs4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 1], ['Gs4', 1], ['Fs4', 2, 'B4'], ['E4', 2, 'E4'],
];

const M_JASMINE = [
  ['E4', 1, 'C4'], ['E4', 0.5], ['G4', 0.5], ['A4', 0.5], ['C5', 0.5], ['C5', 0.5], ['A4', 0.5], ['G4', 1, 'G4'], ['G4', 0.5], ['A4', 0.5], ['G4', 2, 'C4'],
  ['G4', 1, 'C4'], ['G4', 1], ['G4', 1], ['E4', 0.5], ['G4', 0.5], ['A4', 1, 'F4'], ['A4', 1], ['G4', 2, 'C4'],
  ['E4', 1, 'C4'], ['D4', 0.5], ['E4', 0.5], ['G4', 1], ['E4', 0.5], ['D4', 0.5], ['C4', 1, 'G4'], ['D4', 1], ['C4', 3, 'C4'],
];

const M_SAKURA = [
  ['A4', 1, 'A4'], ['A4', 1], ['B4', 2, 'E4'], ['A4', 1, 'A4'], ['A4', 1], ['B4', 2, 'E4'],
  ['A4', 1, 'A4'], ['B4', 1], ['C5', 1], ['B4', 1], ['A4', 1], ['B4', 0.5], ['A4', 0.5], ['F4', 2, 'D4'],
  ['E4', 1, 'E4'], ['C4', 1], ['E4', 1], ['F4', 1], ['E4', 1], ['E4', 0.5], ['C4', 0.5], ['B3', 3, 'E4'],
];

const M_DANUBE = [
  ['C4', 1, 'C4'], ['E4', 1], ['G4', 1, 'G4'], ['G4', 1], ['G4', 2], ['G5', 1, 'C4'], ['G5', 1], ['E5', 2, 'C4'],
  ['C4', 1, 'G4'], ['E4', 1], ['G4', 1], ['G4', 1], ['G4', 2], ['F5', 1, 'G4'], ['F5', 1], ['D5', 2, 'G4'],
  ['B3', 1, 'G4'], ['D4', 1], ['F4', 1], ['A4', 1], ['A4', 2], ['F5', 1, 'G4'], ['F5', 1], ['D5', 2, 'G4'], ['E5', 3, 'C4'],
];

const M_LANTERN = [
  ['G4', 1, 'C4'], ['A4', 1], ['C5', 1], ['E5', 1], ['D5', 1, 'G4'], ['C5', 1], ['A4', 2, 'F4'],
  ['G4', 1, 'C4'], ['E4', 1], ['G4', 1], ['A4', 1], ['G4', 2, 'C4'], ['E4', 2, 'C4'],
  ['C5', 1, 'F4'], ['D5', 1], ['E5', 1], ['G5', 1], ['E5', 1, 'C4'], ['D5', 1], ['C5', 2, 'C4'],
  ['A4', 1, 'F4'], ['G4', 1], ['E4', 1], ['D4', 1, 'G4'], ['C4', 3, 'C4'],
];

const M_SPRING_WALTZ = [
  ['E4', 1, 'C4'], ['G4', 1], ['C5', 1], ['B4', 1, 'G4'], ['A4', 1], ['G4', 1],
  ['F4', 1, 'F4'], ['A4', 1], ['C5', 1], ['G4', 2, 'C4'], ['E4', 1],
  ['D4', 1, 'G4'], ['F4', 1], ['A4', 1], ['G4', 1, 'C4'], ['E4', 1], ['D4', 1], ['C4', 3, 'C4'],
];

// --- NATURE / CLASSICAL / LULLABY MELODIES ---
const M_MORNING = [
  ['G4', 1, 'C4'], ['E4', 1], ['D4', 1], ['C4', 1, 'G4'], ['D4', 1], ['E4', 1],
  ['G4', 1, 'C4'], ['E4', 1], ['D4', 1], ['C4', 1, 'G4'], ['D4', 0.5], ['E4', 0.5], ['D4', 0.5], ['E4', 0.5],
  ['G4', 1, 'C4'], ['E4', 1], ['G4', 1], ['A4', 1, 'F4'], ['E4', 1], ['A4', 1], ['G4', 1, 'C4'], ['E4', 1], ['D4', 1], ['C4', 3, 'C4'],
];

const M_CANON = [
  ['Fs5', 2, 'D4'], ['E5', 2, 'A4'], ['D5', 2, 'B4'], ['Cs5', 2, 'Fs4'],
  ['B4', 2, 'G4'], ['A4', 2, 'D4'], ['B4', 2, 'G4'], ['Cs5', 2, 'A4'],
  ['D5', 1, 'D4'], ['Fs5', 1], ['A5', 1], ['G5', 1, 'A4'], ['Fs5', 1, 'B4'], ['D5', 1], ['Fs5', 1], ['E5', 1, 'Fs4'],
  ['D5', 1, 'G4'], ['B4', 1], ['D5', 1], ['A4', 1, 'D4'], ['G4', 1, 'G4'], ['B4', 1], ['A4', 1, 'A4'], ['G4', 1], ['D5', 3, 'D4'],
];

const M_TWINKLE = [
  ['C4', 1, 'C4'], ['C4', 1], ['G4', 1, 'G4'], ['G4', 1], ['A4', 1, 'F4'], ['A4', 1], ['G4', 2, 'C4'],
  ['F4', 1, 'F4'], ['F4', 1], ['E4', 1, 'C4'], ['E4', 1], ['D4', 1, 'G4'], ['D4', 1], ['C4', 2, 'C4'],
  ['G4', 1, 'G4'], ['G4', 1], ['F4', 1, 'F4'], ['F4', 1], ['E4', 1, 'C4'], ['E4', 1], ['D4', 2, 'G4'],
  ['C4', 1, 'C4'], ['C4', 1], ['G4', 1, 'G4'], ['G4', 1], ['A4', 1, 'F4'], ['A4', 1], ['G4', 2, 'C4'],
  ['F4', 1, 'F4'], ['F4', 1], ['E4', 1, 'C4'], ['E4', 1], ['D4', 1, 'G4'], ['D4', 1], ['C4', 3, 'C4'],
];

const M_BRAHMS = [
  ['E4', 0.5, 'C4'], ['E4', 0.5], ['G4', 2, 'C4'], ['E4', 0.5], ['E4', 0.5], ['G4', 2, 'C4'],
  ['E4', 0.5, 'C4'], ['G4', 0.5], ['C5', 1], ['B4', 1], ['A4', 1, 'F4'], ['A4', 1], ['G4', 1, 'G4'],
  ['D4', 0.5, 'G4'], ['E4', 0.5], ['F4', 1], ['D4', 1, 'G4'], ['D4', 0.5], ['E4', 0.5], ['F4', 2, 'G4'],
  ['D4', 0.5, 'G4'], ['F4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 1, 'C4'], ['B4', 1], ['C5', 2, 'C4'],
  ['C4', 0.5, 'F4'], ['C4', 0.5], ['C5', 2, 'F4'], ['A4', 0.5], ['F4', 0.5], ['G4', 2, 'C4'], ['E4', 0.5], ['C4', 0.5], ['F4', 1, 'G4'], ['E4', 1], ['D4', 1], ['C4', 3, 'C4'],
];

const M_ELISE = [
  ['E5', 0.5, 'A4'], ['Ds5', 0.5], ['E5', 0.5], ['Ds5', 0.5], ['E5', 0.5], ['B4', 0.5], ['D5', 0.5], ['C5', 0.5],
  ['A4', 1.5, 'A4'], ['C4', 0.5], ['E4', 0.5], ['A4', 0.5], ['B4', 1.5, 'E4'], ['E4', 0.5], ['Gs4', 0.5], ['B4', 0.5], ['C5', 1.5, 'A4'], ['E4', 0.5],
  ['E5', 0.5, 'A4'], ['Ds5', 0.5], ['E5', 0.5], ['Ds5', 0.5], ['E5', 0.5], ['B4', 0.5], ['D5', 0.5], ['C5', 0.5],
  ['A4', 1.5, 'A4'], ['C4', 0.5], ['E4', 0.5], ['A4', 0.5], ['B4', 1.5, 'E4'], ['E4', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 2.5, 'A4'],
];

const M_ODE = [
  ['E4', 1, 'C4'], ['E4', 1], ['F4', 1], ['G4', 1], ['G4', 1, 'G4'], ['F4', 1], ['E4', 1], ['D4', 1],
  ['C4', 1, 'C4'], ['C4', 1], ['D4', 1], ['E4', 1], ['E4', 1.5, 'G4'], ['D4', 0.5], ['D4', 2, 'G4'],
  ['E4', 1, 'C4'], ['E4', 1], ['F4', 1], ['G4', 1], ['G4', 1, 'G4'], ['F4', 1], ['E4', 1], ['D4', 1],
  ['C4', 1, 'C4'], ['C4', 1], ['D4', 1], ['E4', 1], ['D4', 1.5, 'G4'], ['C4', 0.5], ['C4', 3, 'C4'],
];

const M_MINUET = [
  ['D5', 1, 'G4'], ['G4', 0.5], ['A4', 0.5], ['B4', 0.5], ['C5', 0.5], ['D5', 1, 'D4'], ['G4', 1], ['G4', 1],
  ['E5', 1, 'C4'], ['C5', 0.5], ['D5', 0.5], ['E5', 0.5], ['Fs5', 0.5], ['G5', 1, 'G4'], ['G4', 1], ['G4', 1],
  ['C5', 1, 'F4'], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5], ['B4', 1, 'G4'], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Fs4', 1, 'D4'], ['G4', 0.5], ['A4', 0.5], ['B4', 0.5], ['G4', 0.5], ['A4', 3, 'D4'],
];

const M_CLAIR = [
  ['G5', 2, 'C4'], ['E5', 2, 'C4'], ['F5', 1], ['E5', 1], ['D5', 3, 'G4'],
  ['E5', 1, 'C4'], ['D5', 1], ['C5', 2, 'A4'], ['D5', 1], ['C5', 1], ['B4', 3, 'G4'],
  ['C5', 1, 'F4'], ['B4', 1], ['A4', 2, 'F4'], ['G4', 2, 'C4'], ['E4', 3, 'C4'],
];

const M_SWAN = [
  ['E5', 2, 'A4'], ['A4', 0.5], ['B4', 0.5], ['C5', 0.5], ['D5', 0.5], ['E5', 1.5, 'A4'], ['C5', 0.5], ['E5', 1.5], ['C5', 0.5], ['E5', 1.5], ['A4', 0.5], ['C5', 1], ['A4', 1], ['F4', 1, 'F4'], ['C5', 1], ['A4', 3, 'A4'],
];

const M_GYMNOPEDIE = [
  ['G4', 2, 'C4'], ['B4', 2, 'G4'], ['A4', 2, 'F4'], ['G4', 2, 'C4'], ['Fs4', 2, 'D4'], ['E4', 2, 'C4'], ['D4', 3, 'G4'],
  ['B4', 2, 'G4'], ['C5', 2, 'C4'], ['D5', 2, 'G4'], ['E5', 2, 'C4'], ['D5', 2, 'G4'], ['B4', 3, 'G4'],
];

const M_AIR = [
  ['E5', 3, 'C4'], ['F5', 0.5], ['E5', 0.5], ['D5', 2, 'G4'], ['C5', 2, 'A4'], ['B4', 1, 'E4'], ['C5', 1], ['D5', 2, 'G4'], ['G4', 2, 'G4'], ['C5', 3, 'C4'],
];

const M_BARCAROLLE = [
  ['E4', 1.5, 'C4'], ['G4', 0.5], ['E4', 1], ['F4', 1.5, 'F4'], ['A4', 0.5], ['F4', 1], ['G4', 1.5, 'G4'], ['B4', 0.5], ['G4', 1], ['C5', 3, 'C4'],
];

const mk = (id, title, cat, tempoMs, seq) => ({
  id,
  title,
  cat,
  tempoMs,
  notes: [...seq, ...seq],
});

export const THEME_PLAYLISTS = {
  noel: [
    mk('n1', 'Jingle Bells', 'Christmas · Instrumental', 330, M_JINGLE),
    mk('n2', 'Silent Night', 'Christmas · Instrumental', 420, M_SILENT),
    mk('n3', 'We Wish You a Merry Christmas', 'Christmas · Instrumental', 360, M_WE_WISH),
    mk('n4', 'Deck the Halls', 'Christmas · Instrumental', 325, M_DECK),
    mk('n5', 'Joy to the World', 'Christmas · Instrumental', 355, M_JOY),
    mk('n6', 'O Christmas Tree', 'Christmas · Instrumental', 385, M_TANNENBAUM),
    mk('n7', 'The First Noel', 'Christmas · Instrumental', 395, M_FIRST_NOEL),
    mk('n8', 'What Child Is This?', 'Christmas · Instrumental', 410, M_GREENSLEEVES),
    mk('n9', 'Hark! The Herald Angels Sing', 'Christmas · Instrumental', 355, M_HARK),
    mk('n10', 'O Come, All Ye Faithful', 'Christmas · Instrumental', 380, M_ADESTE),
    mk('n11', 'Angels We Have Heard on High', 'Christmas · Instrumental', 355, M_ANGELS),
    mk('n12', 'Away in a Manger', 'Christmas · Lullaby', 410, M_AWAY_MANGER),
    mk('n13', 'Good King Wenceslas', 'Christmas · Instrumental', 345, M_WENCESLAS),
    mk('n14', 'God Rest Ye Merry, Gentlemen', 'Christmas · Instrumental', 370, M_GOD_REST),
    mk('n15', 'It Came Upon the Midnight Clear', 'Christmas · Lullaby', 410, M_MIDNIGHT_CLEAR),
    mk('n16', 'O Little Town of Bethlehem', 'Christmas · Instrumental', 395, M_BETHLEHEM),
    mk('n17', 'Up on the Housetop', 'Christmas · Cheerful', 325, M_HOUSETOP),
    mk('n18', 'Jolly Old Saint Nicholas', 'Christmas · Cheerful', 340, M_JOLLY_NICK),
    mk('n19', 'Frosty the Snowman', 'Christmas · Cheerful', 335, M_FROSTY),
    mk('n20', 'Rudolph the Red-Nosed Reindeer', 'Christmas · Cheerful', 335, M_RUDOLPH),
  ],
  lunar: [
    mk('l1', 'Happy New Year', 'Lunar New Year · Instrumental', 390, M_HAPPY_NY),
    mk('l2', 'Auld Lang Syne', 'New Year · Instrumental', 410, M_AULD),
    mk('l3', 'The Four Seasons – Spring', 'Spring · Classical', 340, M_SPRING),
    mk('l4', 'Jasmine Flower (Mo Li Hua)', 'Festive · Instrumental', 380, M_JASMINE),
    mk('l5', 'Sakura (Cherry Blossom)', 'Spring · Instrumental', 410, M_SAKURA),
    mk('l6', 'Blue Danube Waltz', 'New Year · Classical', 370, M_DANUBE),
    mk('l7', 'Ode to Joy', 'Festive · Classical', 360, M_ODE),
    mk('l8', 'Voices of Spring', 'Spring · Classical', 350, M_SPRING_WALTZ),
    mk('l9', 'Spring Song (Mendelssohn)', 'Spring · Classical', 380, M_MORNING),
    mk('l10', 'Lunar Lantern Dance', 'Festive · Instrumental', 355, M_LANTERN),
    mk('l11', 'Minuet in G', 'Spring · Classical', 365, M_MINUET),
    mk('l12', 'Canon in D (Pachelbel)', 'Spring · Classical', 410, M_CANON),
    mk('l13', 'Morning in the Courtyard', 'Spring · Instrumental', 395, M_AIR),
    mk('l14', 'New Year Bells', 'Festive · Instrumental', 345, M_DECK),
    mk('l15', 'Moonlit Garden', 'Spring · Lullaby', 425, M_CLAIR),
    mk('l16', 'Gentle Barcarolle', 'Spring · Calm', 405, M_BARCAROLLE),
    mk('l17', 'Blossom Waltz', 'Spring · Instrumental', 370, M_SPRING_WALTZ),
    mk('l18', 'Golden Sunlight', 'Spring · Sunrise', 395, M_MORNING),
    mk('l19', 'Joyful Reunion', 'New Year · Instrumental', 375, M_HAPPY_NY),
    mk('l20', 'Springtime Promenade', 'Spring · Classical', 360, M_MINUET),
  ],
  nature: [
    mk('g1', 'Morning Mood (Grieg)', 'Nature · Sunrise', 410, M_MORNING),
    mk('g2', 'Canon in D (Pachelbel)', 'Nature · Classical', 420, M_CANON),
    mk('g3', 'Twinkle Twinkle Little Star', 'Nature · Lullaby', 400, M_TWINKLE),
    mk('g4', "Brahms' Lullaby", 'Nature · Lullaby', 430, M_BRAHMS),
    mk('g5', 'Für Elise (Beethoven)', 'Nature · Classical', 390, M_ELISE),
    mk('g6', 'Minuet in G (Bach)', 'Nature · Classical', 370, M_MINUET),
    mk('g7', 'Clair de Lune (Debussy)', 'Nature · Calm', 440, M_CLAIR),
    mk('g8', 'Swan Lake Theme', 'Nature · Classical', 410, M_SWAN),
    mk('g9', 'Air on the G String (Bach)', 'Nature · Calm', 435, M_AIR),
    mk('g10', 'Gymnopédie No. 1 (Satie)', 'Nature · Lullaby', 445, M_GYMNOPEDIE),
    mk('g11', 'Barcarolle (Offenbach)', 'Nature · River', 410, M_BARCAROLLE),
    mk('g12', 'Greensleeves', 'Nature · Folk', 415, M_GREENSLEEVES),
    mk('g13', 'Sakura Breeze', 'Nature · Spring', 415, M_SAKURA),
    mk('g14', 'The Four Seasons – Spring', 'Nature · Spring', 350, M_SPRING),
    mk('g15', 'Jasmine Meadow', 'Nature · Calm', 395, M_JASMINE),
    mk('g16', 'Blue Danube River', 'Nature · River', 380, M_DANUBE),
    mk('g17', 'Ode to Joy', 'Nature · Cheerful', 365, M_ODE),
    mk('g18', 'Auld Lang Syne', 'Nature · Folk', 420, M_AULD),
    mk('g19', 'Starlight Lullaby', 'Nature · Lullaby', 430, M_SILENT),
    mk('g20', 'Woodland Waltz', 'Nature · Spring', 375, M_SPRING_WALTZ),
  ],
};

let ctx = null;
let masterGain = null;
let timerId = null;
let currentTheme = 'noel';
let trackIdx = 0;
let noteIdx = 0;
let playing = false;
let masterVolume = 0.7;
let shuffle = false;
let repeatOne = false;
const listeners = new Set();
const activeOscs = new Set();

function stopActiveNotes() {
  activeOscs.forEach((osc) => {
    try {
      osc.stop();
      osc.disconnect();
    } catch {}
  });
  activeOscs.clear();
}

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

function ensureAudioCtx() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  if (!ctx) {
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(masterVolume, ctx.currentTime);
    masterGain.connect(ctx.destination);
  }
  return true;
}

function playTone(freq, durationSec, baseGain) {
  if (!ctx || !masterGain || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0005, now);
  gain.gain.exponentialRampToValueAtTime(baseGain, now + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0005, now + Math.max(0.16, durationSec * 0.88));

  osc.connect(gain);
  gain.connect(masterGain);
  activeOscs.add(osc);
  osc.onended = () => activeOscs.delete(osc);
  osc.start(now);
  osc.stop(now + Math.max(0.18, durationSec * 0.9));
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
    playTone(NOTES[melody], durSec, 0.085);
  }
  if (bass && NOTES[bass]) {
    playTone(NOTES[bass], durSec * 1.05, 0.028);
  }

  timerId = window.setTimeout(scheduleNext, ms);
}

export function setMusicTheme(theme) {
  const mapped = THEME_PLAYLISTS[theme] ? theme : 'nature';
  if (mapped === currentTheme) return;
  currentTheme = mapped;
  trackIdx = 0;
  noteIdx = 0;
  stopActiveNotes();
  if (timerId) {
    window.clearTimeout(timerId);
    timerId = null;
  }
  notify();
  if (playing) {
    scheduleNext();
  }
}

export function startNoelMusic() {
  if (!ensureAudioCtx()) return false;
  const wasPlaying = playing;
  playing = true;
  if (ctx.state === 'suspended') {
    ctx.resume().then(() => {
      if (playing && !timerId) {
        scheduleNext();
      }
    }).catch(() => {});
  }
  if (!wasPlaying) {
    notify();
    if (ctx.state === 'running' && !timerId) {
      scheduleNext();
    }
  }
  return true;
}

export function stopNoelMusic() {
  playing = false;
  if (timerId) {
    window.clearTimeout(timerId);
    timerId = null;
  }
  stopActiveNotes();
  notify();
}

export function playNoelTrack(index) {
  if (!ensureAudioCtx()) return null;

  if (timerId) {
    window.clearTimeout(timerId);
    timerId = null;
  }
  stopActiveNotes();

  const list = activeList();
  trackIdx = ((index % list.length) + list.length) % list.length;
  noteIdx = 0;
  playing = true;
  notify();

  if (ctx.state === 'suspended') {
    ctx.resume().then(() => {
      if (playing && !timerId) {
        scheduleNext();
      }
    }).catch(() => {});
  } else {
    scheduleNext();
  }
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
  if (ctx && masterGain) {
    masterGain.gain.setTargetAtTime(masterVolume, ctx.currentTime, 0.02);
  }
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
