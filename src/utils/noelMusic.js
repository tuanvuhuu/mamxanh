/**
 * Trình phát nhạc YouTube IFrame Player API theo 3 Theme (Noel, Lunar New Year, Nature - 20 bài/playlist).
 */
import THEME_PLAYLISTS from '../data/musicPlaylists.json';

let player = null;
let apiLoading = false;
let apiReady = false;
let currentTheme = 'noel';
let trackIdx = 0;
let playing = false;
let masterVolume = 70; // 0..100
let shuffle = false;
let repeatOne = false;
let loadedVideoId = null;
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
      volume: masterVolume / 100,
      shuffle,
      repeatOne,
    })
  );
}

function ensureContainer() {
  let el = document.getElementById('mx-yt-player-wrap');
  if (!el) {
    el = document.createElement('div');
    el.id = 'mx-yt-player-wrap';
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText =
      'position:fixed;left:-9999px;top:-9999px;width:240px;height:135px;opacity:0;pointer-events:none;';
    const inner = document.createElement('div');
    inner.id = 'mx-yt-player';
    el.appendChild(inner);
    document.body.appendChild(el);
  }
}

function loadYouTubeAPI(cb) {
  if (window.YT && window.YT.Player) {
    apiReady = true;
    cb();
    return;
  }
  const prevReady = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => {
    apiReady = true;
    if (typeof prevReady === 'function') prevReady();
    cb();
  };
  if (!apiLoading) {
    apiLoading = true;
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }
}

function syncPlayback() {
  const list = activeList();
  if (!list.length) return;
  if (trackIdx >= list.length) trackIdx = 0;
  const track = list[trackIdx];
  if (!track?.ytId) return;

  if (!player || !apiReady) {
    ensureContainer();
    loadYouTubeAPI(() => {
      if (player) return;
      const curList = activeList();
      const cur = curList[trackIdx] || curList[0];
      loadedVideoId = cur.ytId;
      player = new window.YT.Player('mx-yt-player', {
        height: '135',
        width: '240',
        videoId: cur.ytId,
        playerVars: {
          autoplay: playing ? 1 : 0,
          controls: 0,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: (e) => {
            e.target.setVolume(masterVolume);
            if (playing) {
              e.target.playVideo();
            }
          },
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.ENDED && playing) {
              if (repeatOne) {
                e.target.seekTo(0);
                e.target.playVideo();
              } else {
                nextNoelTrack();
              }
            }
          },
          onError: () => {
            if (playing) {
              nextNoelTrack();
            }
          },
        },
      });
    });
    return;
  }

  try {
    player.setVolume(masterVolume);
    if (loadedVideoId !== track.ytId) {
      loadedVideoId = track.ytId;
      if (playing) {
        player.loadVideoById(track.ytId);
      } else {
        player.cueVideoById(track.ytId);
      }
    } else if (playing) {
      player.playVideo();
    } else {
      player.pauseVideo();
    }
  } catch {}
}

export function setMusicTheme(theme) {
  const mapped = THEME_PLAYLISTS[theme] ? theme : 'nature';
  if (mapped === currentTheme) return;
  currentTheme = mapped;
  trackIdx = 0;
  notify();
  if (playing) {
    syncPlayback();
  }
}

export function startNoelMusic() {
  const wasPlaying = playing;
  playing = true;
  syncPlayback();
  if (!wasPlaying) notify();
  return true;
}

export function stopNoelMusic() {
  playing = false;
  try {
    player?.pauseVideo?.();
  } catch {}
  notify();
}

export function playNoelTrack(index) {
  const list = activeList();
  trackIdx = ((index % list.length) + list.length) % list.length;
  playing = true;
  syncPlayback();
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
  masterVolume = Math.round(Math.max(0, Math.min(1, Number(v))) * 100);
  try {
    player?.setVolume?.(masterVolume);
  } catch {}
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
    volume: masterVolume / 100,
    shuffle,
    repeatOne,
  };
}

export function subscribeNoelTrack(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
