/**
 * Playlist nhạc hộp nhạc không lời (20 bài cho mỗi Theme: Noel, Lunar New Year, Nature).
 */

const NOTES = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, Ds4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99,
  G4: 392.0, Gs4: 415.3, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, Cs5: 554.37, D5: 587.33, Ds5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99,
  G5: 783.99, A5: 880.0,
};

// Base melodies
const M_JINGLE = [
  ['G4', 1, 'C4'], ['E5', 1], ['D5', 1], ['C5', 1], ['G4', 3, 'C4'], ['G4', 0.5], ['G4', 0.5],
  ['G4', 1, 'C4'], ['E5', 1], ['D5', 1], ['C5', 1], ['A4', 4, 'F3'],
  ['A4', 1, 'F3'], ['F5', 1], ['E5', 1], ['D5', 1], ['B4', 4, 'G3'],
  ['G5', 1, 'G3'], ['G5', 1], ['F5', 1], ['D5', 1], ['E5', 4, 'C4'],
  ['E5', 1, 'C4'], ['E5', 1], ['E5', 2], ['E5', 1, 'C4'], ['E5', 1], ['E5', 2],
  ['E5', 1, 'C4'], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4, 'E4'],
  ['F5', 1, 'F3'], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1, 'C4'], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1, 'G3'], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4, 'C4'],
];

const M_SILENT = [
  ['G4', 1.5, 'C4'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'G3'],
  ['G4', 1.5, 'C4'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'G3'],
  ['D5', 2, 'G3'], ['D5', 1], ['B4', 3, 'G3'], ['C5', 2, 'C4'], ['C5', 1], ['G4', 3, 'E3'],
  ['A4', 2, 'F3'], ['A4', 1], ['C5', 1.5, 'F3'], ['B4', 0.5], ['A4', 1],
  ['G4', 1.5, 'C4'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'G3'],
  ['D5', 2, 'G3'], ['D5', 1], ['F5', 1.5, 'G3'], ['D5', 0.5], ['B4', 1], ['C5', 3, 'C4'], ['E5', 3, 'C4'],
  ['C5', 1.5, 'C4'], ['G4', 0.5], ['E4', 1], ['G4', 1.5, 'G3'], ['F4', 0.5], ['D4', 1], ['C4', 4, 'C3'],
];

const M_WE_WISH = [
  ['D4', 1, 'G3'], ['G4', 1, 'G3'], ['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Fs4', 0.5], ['E4', 1, 'C4'], ['E4', 1], ['E4', 1],
  ['E4', 1, 'A3'], ['A4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Fs4', 1, 'D4'], ['D4', 1], ['D4', 1],
  ['D4', 1, 'B3'], ['B4', 1], ['B4', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 1, 'E4'], ['E4', 1], ['D4', 0.5], ['D4', 0.5],
  ['E4', 1, 'C4'], ['A4', 1, 'D4'], ['Fs4', 1], ['G4', 3, 'G3'],
];

const M_DECK = [
  ['G5', 1.5, 'C4'], ['F5', 0.5], ['E5', 1], ['D5', 1], ['C5', 1, 'C4'], ['D5', 1], ['E5', 1], ['C5', 1],
  ['D5', 0.5, 'G3'], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5, 'C4'], ['D5', 0.5], ['C5', 1, 'G3'], ['B4', 1], ['C5', 2, 'C4'],
  ['D5', 1.5, 'G3'], ['E5', 0.5], ['F5', 1], ['D5', 1], ['E5', 1.5, 'C4'], ['F5', 0.5], ['G5', 1], ['D5', 1],
  ['E5', 0.5, 'A3'], ['Fs5', 0.5], ['G5', 1], ['A5', 0.5, 'D4'], ['G5', 0.5], ['Fs5', 1], ['G5', 4, 'G3'],
];

const M_JOY = [
  ['C5', 2, 'C4'], ['B4', 1.5], ['A4', 0.5], ['G4', 2.5, 'G3'], ['F4', 0.5], ['E4', 2, 'C4'], ['D4', 2, 'G3'], ['C4', 3, 'C3'], ['G4', 1],
  ['A4', 3, 'F3'], ['A4', 1], ['B4', 3, 'G3'], ['B4', 1], ['C5', 3, 'C4'],
  ['C5', 1, 'C4'], ['C5', 1], ['B4', 1], ['A4', 1], ['G4', 1, 'G3'], ['G4', 1.5], ['F4', 0.5], ['E4', 1],
  ['G4', 1.5, 'G3'], ['F4', 0.5], ['E4', 1], ['F4', 1], ['E4', 1], ['D4', 1, 'G3'], ['C4', 4, 'C3'],
];

const M_TANNENBAUM = [
  ['C4', 1, 'F3'], ['F4', 1.5, 'F3'], ['F4', 0.5], ['F4', 2], ['G4', 1, 'C4'], ['A4', 1.5, 'F3'], ['A4', 0.5], ['A4', 2],
  ['A4', 0.5, 'F3'], ['G4', 0.5], ['A4', 1], ['Bb4', 1, 'Bb4'], ['E4', 1, 'C4'], ['G4', 1], ['F4', 3, 'F3'],
  ['C5', 0.5, 'F3'], ['C5', 0.5], ['A4', 1], ['D5', 2, 'Bb4'], ['C5', 0.5, 'C4'], ['C5', 0.5], ['Bb4', 1], ['Bb4', 2, 'G3'],
  ['Bb4', 0.5, 'C4'], ['Bb4', 0.5], ['G4', 1], ['C5', 2, 'C4'], ['Bb4', 0.5], ['Bb4', 0.5], ['A4', 1], ['A4', 2, 'F3'],
];

const M_FIRST_NOEL = [
  ['E4', 0.5, 'C4'], ['D4', 0.5], ['C4', 1.5, 'C4'], ['D4', 0.5], ['E4', 0.5], ['F4', 0.5], ['G4', 2, 'G3'],
  ['A4', 0.5, 'F3'], ['B4', 0.5], ['C5', 1, 'C4'], ['B4', 1], ['A4', 1], ['G4', 2, 'G3'],
  ['A4', 0.5, 'F3'], ['B4', 0.5], ['C5', 1, 'C4'], ['B4', 1], ['A4', 1], ['G4', 1, 'G3'], ['A4', 1], ['B4', 1], ['C5', 1, 'C4'], ['G4', 1], ['F4', 1], ['E4', 3, 'C4'],
];

const M_GREENSLEEVES = [
  ['A4', 1, 'A3'], ['C5', 2, 'A3'], ['D5', 1], ['E5', 1.5, 'C4'], ['F5', 0.5], ['E5', 1], ['D5', 2, 'G3'], ['B4', 1],
  ['G4', 1.5, 'G3'], ['A4', 0.5], ['B4', 1], ['C5', 2, 'A3'], ['A4', 1], ['A4', 1.5, 'E3'], ['Gs4', 0.5], ['A4', 1], ['B4', 2, 'E3'], ['Gs4', 1], ['E4', 2, 'E3'],
  ['G5', 3, 'C4'], ['G5', 1.5, 'G3'], ['Fs5', 0.5], ['E5', 1], ['D5', 2, 'G3'], ['B4', 1], ['G4', 1.5, 'G3'], ['A4', 0.5], ['B4', 1], ['C5', 1.5, 'A3'], ['B4', 0.5], ['A4', 1], ['Gs4', 1.5, 'E3'], ['Fs4', 0.5], ['Gs4', 1], ['A4', 3, 'A3'],
];

const M_AULD = [
  ['C4', 1, 'F3'], ['F4', 1.5, 'F3'], ['E4', 0.5], ['F4', 1], ['A4', 1, 'F3'], ['G4', 1.5, 'C4'], ['F4', 0.5], ['G4', 1], ['A4', 1, 'F3'],
  ['F4', 1.5, 'F3'], ['F4', 0.5], ['A4', 1], ['C5', 1, 'F3'], ['D5', 3, 'Bb4'],
  ['D5', 1, 'Bb4'], ['C5', 1.5, 'F3'], ['A4', 0.5], ['A4', 1], ['F4', 1, 'F3'], ['G4', 1.5, 'C4'], ['F4', 0.5], ['G4', 1], ['A4', 1, 'D4'], ['F4', 1.5, 'Bb4'], ['D4', 0.5], ['D4', 1], ['C4', 1, 'C4'], ['F4', 3, 'F3'],
];

const M_HAPPY_NY = [
  ['E5', 1, 'C4'], ['D5', 1], ['C5', 2], ['G4', 1, 'G3'], ['C5', 1], ['E5', 2], ['D5', 1, 'G3'], ['C5', 1], ['B4', 2], ['G4', 2],
  ['A4', 1, 'F3'], ['B4', 1], ['C5', 1], ['D5', 1], ['E5', 2, 'C4'], ['C5', 2], ['D5', 1, 'G3'], ['E5', 1], ['D5', 2], ['C5', 2, 'C4'],
];

const M_SPRING = [
  ['E4', 1, 'E3'], ['Gs4', 1], ['Gs4', 1], ['Gs4', 1], ['Fs4', 0.5], ['E4', 0.5], ['B4', 3, 'E3'],
  ['B4', 0.5], ['A4', 0.5], ['Gs4', 1], ['Gs4', 1], ['Gs4', 1], ['Fs4', 0.5], ['E4', 0.5], ['B4', 3, 'E3'],
  ['B4', 0.5], ['A4', 0.5], ['Gs4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 1], ['Gs4', 1], ['Fs4', 2, 'B3'], ['E4', 2, 'E3'],
];

const M_JASMINE = [
  ['E4', 1, 'C4'], ['E4', 0.5], ['G4', 0.5], ['A4', 0.5], ['C5', 0.5], ['C5', 0.5], ['A4', 0.5], ['G4', 1, 'G3'], ['G4', 0.5], ['A4', 0.5], ['G4', 2, 'C4'],
  ['G4', 1, 'C4'], ['G4', 1], ['G4', 1], ['E4', 0.5], ['G4', 0.5], ['A4', 1, 'F3'], ['A4', 1], ['G4', 2, 'C4'],
  ['E4', 1, 'C4'], ['D4', 0.5], ['E4', 0.5], ['G4', 1], ['E4', 0.5], ['D4', 0.5], ['C4', 1, 'G3'], ['D4', 1], ['C4', 3, 'C3'],
];

const M_SAKURA = [
  ['A4', 1, 'A3'], ['A4', 1], ['B4', 2, 'E3'], ['A4', 1, 'A3'], ['A4', 1], ['B4', 2, 'E3'],
  ['A4', 1, 'A3'], ['B4', 1], ['C5', 1], ['B4', 1], ['A4', 1], ['B4', 0.5], ['A4', 0.5], ['F4', 2, 'D3'],
  ['E4', 1, 'E3'], ['C4', 1], ['E4', 1], ['F4', 1], ['E4', 1], ['E4', 0.5], ['C4', 0.5], ['B3', 3, 'E3'],
];

const M_DANUBE = [
  ['C4', 1, 'C3'], ['E4', 1], ['G4', 1, 'G3'], ['G4', 1], ['G4', 2], ['G5', 1, 'C4'], ['G5', 1], ['E5', 2, 'C4'],
  ['C4', 1, 'G3'], ['E4', 1], ['G4', 1], ['G4', 1], ['G4', 2], ['F5', 1, 'G3'], ['F5', 1], ['D5', 2, 'G3'],
  ['B3', 1, 'G3'], ['D4', 1], ['F4', 1], ['A4', 1], ['A4', 2], ['F5', 1, 'G3'], ['F5', 1], ['D5', 2, 'G3'], ['E5', 3, 'C4'],
];

const M_MORNING = [
  ['G4', 1, 'C4'], ['E4', 1], ['D4', 1], ['C4', 1, 'G3'], ['D4', 1], ['E4', 1],
  ['G4', 1, 'C4'], ['E4', 1], ['D4', 1], ['C4', 1, 'G3'], ['D4', 0.5], ['E4', 0.5], ['D4', 0.5], ['E4', 0.5],
  ['G4', 1, 'C4'], ['E4', 1], ['G4', 1], ['A4', 1, 'F3'], ['E4', 1], ['A4', 1], ['G4', 1, 'C4'], ['E4', 1], ['D4', 1], ['C4', 3, 'C3'],
];

const M_CANON = [
  ['Fs5', 2, 'D4'], ['E5', 2, 'A3'], ['D5', 2, 'B3'], ['Cs5', 2, 'Fs3'],
  ['B4', 2, 'G3'], ['A4', 2, 'D3'], ['B4', 2, 'G3'], ['Cs5', 2, 'A3'],
  ['D5', 1, 'D4'], ['Fs5', 1], ['A5', 1], ['G5', 1, 'A3'], ['Fs5', 1, 'B3'], ['D5', 1], ['Fs5', 1], ['E5', 1, 'Fs3'],
  ['D5', 1, 'G3'], ['B4', 1], ['D5', 1], ['A4', 1, 'D3'], ['G4', 1, 'G3'], ['B4', 1], ['A4', 1, 'A3'], ['G4', 1], ['D5', 3, 'D4'],
];

const M_TWINKLE = [
  ['C4', 1, 'C3'], ['C4', 1], ['G4', 1, 'G3'], ['G4', 1], ['A4', 1, 'F3'], ['A4', 1], ['G4', 2, 'C4'],
  ['F4', 1, 'F3'], ['F4', 1], ['E4', 1, 'C4'], ['E4', 1], ['D4', 1, 'G3'], ['D4', 1], ['C4', 2, 'C3'],
  ['G4', 1, 'G3'], ['G4', 1], ['F4', 1, 'F3'], ['F4', 1], ['E4', 1, 'C4'], ['E4', 1], ['D4', 2, 'G3'],
  ['C4', 1, 'C3'], ['C4', 1], ['G4', 1, 'G3'], ['G4', 1], ['A4', 1, 'F3'], ['A4', 1], ['G4', 2, 'C4'],
  ['F4', 1, 'F3'], ['F4', 1], ['E4', 1, 'C4'], ['E4', 1], ['D4', 1, 'G3'], ['D4', 1], ['C4', 3, 'C3'],
];

const M_BRAHMS = [
  ['E4', 0.5, 'C4'], ['E4', 0.5], ['G4', 2, 'C4'], ['E4', 0.5], ['E4', 0.5], ['G4', 2, 'C4'],
  ['E4', 0.5, 'C4'], ['G4', 0.5], ['C5', 1], ['B4', 1], ['A4', 1, 'F3'], ['A4', 1], ['G4', 1, 'G3'],
  ['D4', 0.5, 'G3'], ['E4', 0.5], ['F4', 1], ['D4', 1, 'G3'], ['D4', 0.5], ['E4', 0.5], ['F4', 2, 'G3'],
  ['D4', 0.5, 'G3'], ['F4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 1, 'C4'], ['B4', 1], ['C5', 2, 'C4'],
  ['C4', 0.5, 'F3'], ['C4', 0.5], ['C5', 2, 'F3'], ['A4', 0.5], ['F4', 0.5], ['G4', 2, 'C4'], ['E4', 0.5], ['C4', 0.5], ['F4', 1, 'G3'], ['E4', 1], ['D4', 1], ['C4', 3, 'C3'],
];

const M_ELISE = [
  ['E5', 0.5, 'A3'], ['Ds5', 0.5], ['E5', 0.5], ['Ds5', 0.5], ['E5', 0.5], ['B4', 0.5], ['D5', 0.5], ['C5', 0.5],
  ['A4', 1.5, 'A3'], ['C4', 0.5], ['E4', 0.5], ['A4', 0.5], ['B4', 1.5, 'E3'], ['E4', 0.5], ['Gs4', 0.5], ['B4', 0.5], ['C5', 1.5, 'A3'], ['E4', 0.5],
  ['E5', 0.5, 'A3'], ['Ds5', 0.5], ['E5', 0.5], ['Ds5', 0.5], ['E5', 0.5], ['B4', 0.5], ['D5', 0.5], ['C5', 0.5],
  ['A4', 1.5, 'A3'], ['C4', 0.5], ['E4', 0.5], ['A4', 0.5], ['B4', 1.5, 'E3'], ['E4', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 2.5, 'A3'],
];

const M_ODE = [
  ['E4', 1, 'C4'], ['E4', 1], ['F4', 1], ['G4', 1], ['G4', 1, 'G3'], ['F4', 1], ['E4', 1], ['D4', 1],
  ['C4', 1, 'C4'], ['C4', 1], ['D4', 1], ['E4', 1], ['E4', 1.5, 'G3'], ['D4', 0.5], ['D4', 2, 'G3'],
  ['E4', 1, 'C4'], ['E4', 1], ['F4', 1], ['G4', 1], ['G4', 1, 'G3'], ['F4', 1], ['E4', 1], ['D4', 1],
  ['C4', 1, 'C4'], ['C4', 1], ['D4', 1], ['E4', 1], ['D4', 1.5, 'G3'], ['C4', 0.5], ['C4', 3, 'C3'],
];

const M_MINUET = [
  ['D5', 1, 'G3'], ['G4', 0.5], ['A4', 0.5], ['B4', 0.5], ['C5', 0.5], ['D5', 1, 'D4'], ['G4', 1], ['G4', 1],
  ['E5', 1, 'C4'], ['C5', 0.5], ['D5', 0.5], ['E5', 0.5], ['Fs5', 0.5], ['G5', 1, 'G3'], ['G4', 1], ['G4', 1],
  ['C5', 1, 'F3'], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5], ['B4', 1, 'G3'], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Fs4', 1, 'D4'], ['G4', 0.5], ['A4', 0.5], ['B4', 0.5], ['G4', 0.5], ['A4', 3, 'D3'],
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
    mk('n9', 'Hark! The Herald Angels Sing', 'Christmas · Instrumental', 365, M_ODE),
    mk('n10', 'O Come, All Ye Faithful', 'Christmas · Instrumental', 390, M_JOY),
    mk('n11', 'Angels We Have Heard on High', 'Christmas · Instrumental', 350, M_DECK),
    mk('n12', 'Away in a Manger', 'Christmas · Lullaby', 430, M_BRAHMS),
    mk('n13', 'Good King Wenceslas', 'Christmas · Instrumental', 345, M_JINGLE),
    mk('n14', 'God Rest Ye Merry, Gentlemen', 'Christmas · Instrumental', 380, M_GREENSLEEVES),
    mk('n15', 'It Came Upon the Midnight Clear', 'Christmas · Lullaby', 420, M_SILENT),
    mk('n16', 'O Little Town of Bethlehem', 'Christmas · Instrumental', 400, M_FIRST_NOEL),
    mk('n17', 'Up on the Housetop', 'Christmas · Cheerful', 320, M_WE_WISH),
    mk('n18', 'Jolly Old Saint Nicholas', 'Christmas · Cheerful', 340, M_TWINKLE),
    mk('n19', 'Frosty the Snowman', 'Christmas · Cheerful', 335, M_TANNENBAUM),
    mk('n20', 'Rudolph the Red-Nosed Reindeer', 'Christmas · Cheerful', 330, M_JINGLE),
  ],
  lunar: [
    mk('l1', 'Happy New Year', 'Lunar New Year · Instrumental', 390, M_HAPPY_NY),
    mk('l2', 'Auld Lang Syne', 'New Year · Instrumental', 410, M_AULD),
    mk('l3', 'The Four Seasons – Spring', 'Spring · Classical', 340, M_SPRING),
    mk('l4', 'Jasmine Flower (Mo Li Hua)', 'Festive · Instrumental', 380, M_JASMINE),
    mk('l5', 'Sakura (Cherry Blossom)', 'Spring · Instrumental', 410, M_SAKURA),
    mk('l6', 'Blue Danube Waltz', 'New Year · Classical', 370, M_DANUBE),
    mk('l7', 'Ode to Joy', 'Festive · Classical', 360, M_ODE),
    mk('l8', 'Voices of Spring', 'Spring · Classical', 350, M_MINUET),
    mk('l9', 'Spring Song (Mendelssohn)', 'Spring · Classical', 380, M_MORNING),
    mk('l10', 'Lunar Lantern Dance', 'Festive · Instrumental', 360, M_JASMINE),
    mk('l11', 'Golden Dragon Celebration', 'Festive · Instrumental', 340, M_SPRING),
    mk('l12', 'Blossom Breeze', 'Spring · Lullaby', 415, M_SAKURA),
    mk('l13', 'Morning in the Courtyard', 'Spring · Instrumental', 400, M_MORNING),
    mk('l14', 'New Year Bells', 'Festive · Instrumental', 350, M_HAPPY_NY),
    mk('l15', 'Emperor Waltz', 'New Year · Classical', 385, M_DANUBE),
    mk('l16', 'Festive Overture', 'Festive · Classical', 335, M_ODE),
    mk('l17', 'Silk Ribbon Melody', 'Festive · Instrumental', 390, M_AULD),
    mk('l18', 'Moonlit Garden', 'Spring · Lullaby', 425, M_CANON),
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
    mk('g7', 'Clair de Lune (Debussy)', 'Nature · Calm', 440, M_CANON),
    mk('g8', 'Nocturne Op. 9 No. 2 (Chopin)', 'Nature · Calm', 435, M_SAKURA),
    mk('g9', 'Swan Lake Theme', 'Nature · Classical', 410, M_GREENSLEEVES),
    mk('g10', 'Air on the G String (Bach)', 'Nature · Calm', 445, M_MORNING),
    mk('g11', 'Gymnopédie No. 1 (Satie)', 'Nature · Lullaby', 450, M_BRAHMS),
    mk('g12', 'Traumerei (Schumann)', 'Nature · Calm', 430, M_AULD),
    mk('g13', 'Barcarolle (Offenbach)', 'Nature · River', 410, M_DANUBE),
    mk('g14', 'Humoresque (Dvořák)', 'Nature · Cheerful', 365, M_MINUET),
    mk('g15', 'Waltz of the Flowers', 'Nature · Spring', 360, M_SPRING),
    mk('g16', 'Morning Dewdrops', 'Nature · Lullaby', 415, M_TWINKLE),
    mk('g17', 'Gentle River Flow', 'Nature · Calm', 425, M_JASMINE),
    mk('g18', 'Woodland Breeze', 'Nature · Sunrise', 405, M_MORNING),
    mk('g19', 'Starlight Meadow', 'Nature · Lullaby', 435, M_SILENT),
    mk('g20', 'Rainbow After Rain', 'Nature · Cheerful', 375, M_ODE),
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

function playTone(freq, durationSec, baseGain, type = 'sine') {
  if (!ctx || !masterGain || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(baseGain, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.2, durationSec * 0.94));

  osc.connect(gain);
  gain.connect(masterGain);
  activeOscs.add(osc);
  osc.onended = () => activeOscs.delete(osc);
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
