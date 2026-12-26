/**
 * Trình phát nhạc MP3 thật (HTML5 Audio) theo 3 Theme: Noel, Lunar New Year, Nature (20 bài/playlist).
 */
import THEME_PLAYLISTS from '../data/musicPlaylists.json';

let audio = null;
let currentTheme = 'noel';
let trackIdx = 0;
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

function ensureAudio() {
  if (audio) return audio;
  audio = new Audio();
  audio.preload = 'auto';
  audio.volume = masterVolume;

  audio.addEventListener('ended', () => {
    if (!playing) return;
    if (repeatOne) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
      return;
    }
    nextNoelTrack();
  });

  audio.addEventListener('error', () => {
    if (!playing) return;
    nextNoelTrack();
  });

  return audio;
}

function loadAndPlay() {
  const el = ensureAudio();
  const list = activeList();
  if (!list.length) return;
  if (trackIdx >= list.length) trackIdx = 0;
  const track = list[trackIdx];
  if (el.src !== track.url) {
    el.src = track.url;
  }
  el.volume = masterVolume;
  el.play().catch(() => {});
}

export function setMusicTheme(theme) {
  const mapped = THEME_PLAYLISTS[theme] ? theme : 'nature';
  if (mapped === currentTheme) return;
  currentTheme = mapped;
  trackIdx = 0;
  notify();
  if (playing) {
    loadAndPlay();
  }
}

export function startNoelMusic() {
  const wasPlaying = playing;
  playing = true;
  loadAndPlay();
  if (!wasPlaying) notify();
  return true;
}

export function stopNoelMusic() {
  playing = false;
  if (audio) {
    audio.pause();
  }
  notify();
}

export function playNoelTrack(index) {
  const list = activeList();
  trackIdx = ((index % list.length) + list.length) % list.length;
  playing = true;
  loadAndPlay();
  notify();
  return list[trackIdx];
}

export function nextNoelTrack() {
  const list = activeList();
  const next =
    shuffle && list.length > 1
      ? (trackIdx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length
      : (trackIdx + 1) % list.length;
  return playNoelTrack(next);
}

export function prevNoelTrack() {
  return playNoelTrack(trackIdx - 1);
}

export function setNoelVolume(v) {
  masterVolume = Math.max(0, Math.min(1, Number(v)));
  if (audio) {
    audio.volume = masterVolume;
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
