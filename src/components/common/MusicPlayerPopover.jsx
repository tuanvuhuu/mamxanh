import {
  Disc3,
  Pause,
  Play,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  nextNoelTrack,
  playNoelTrack,
  prevNoelTrack,
  setNoelVolume,
  toggleNoelRepeatOne,
  toggleNoelShuffle,
} from '../../utils/noelMusic';
import { useLang } from '../../data/i18n';

export default function MusicPlayerPopover({
  open,
  onClose,
  playerState,
  musicOn,
  onTogglePlay,
  onSelectTrack,
}) {
  const { t } = useLang();
  if (!open) return null;

  const { playlist = [], track, trackIdx, volume, shuffle, repeatOne } = playerState;

  return (
    <div className="fixed sm:absolute right-3 left-3 sm:left-auto sm:right-0 top-16 sm:top-full sm:mt-2 z-50 sm:w-[360px] rounded-3xl border border-emerald-100 bg-white/95 backdrop-blur p-4 shadow-xl space-y-3.5">
      {/* Header Now Playing */}
      <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${
              musicOn
                ? 'bg-orange-50 border-orange-200 text-orange-600'
                : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}
          >
            <Disc3 className={`w-5 h-5 ${musicOn ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
          </span>
          <div className="min-w-0">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-orange-600 block">
              {track?.cat || 'Nhạc Noel & Không lời'}
            </span>
            <b className="block text-sm font-extrabold text-slate-900 truncate">
              {track?.title}
            </b>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
          aria-label="Đóng trình phát nhạc"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Controls: Shuffle / Prev / Play-Pause / Next / Repeat */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => toggleNoelShuffle()}
          title="Phát ngẫu nhiên"
          className={`w-9 h-9 rounded-full flex items-center justify-center border transition cursor-pointer ${
            shuffle
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'border-slate-200 text-slate-500 hover:bg-slate-50'
          }`}
        >
          <Shuffle className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const prevIdx = trackIdx - 1;
              if (onSelectTrack) onSelectTrack(prevIdx);
              else prevNoelTrack();
            }}
            title="Bài trước"
            className="w-9 h-9 rounded-full border border-slate-200 hover:border-emerald-500 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            title={musicOn ? 'Tạm dừng' : 'Phát nhạc'}
            className="w-11 h-11 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white flex items-center justify-center shadow-sm cursor-pointer transition"
          >
            {musicOn ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              if (onSelectTrack) {
                const next = nextNoelTrack();
                if (next) onSelectTrack(-999);
              } else {
                nextNoelTrack();
              }
            }}
            title="Bài tiếp theo"
            className="w-9 h-9 rounded-full border border-slate-200 hover:border-emerald-500 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => toggleNoelRepeatOne()}
          title="Lặp lại 1 bài"
          className={`w-9 h-9 rounded-full flex items-center justify-center border transition cursor-pointer ${
            repeatOne
              ? 'bg-orange-50 border-orange-200 text-orange-700'
              : 'border-slate-200 text-slate-500 hover:bg-slate-50'
          }`}
        >
          <Repeat1 className="w-4 h-4" />
        </button>
      </div>

      {/* Volume Slider (âm lượng nhạc trên web) */}
      <div className="flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-slate-50 border border-slate-100">
        <button
          type="button"
          onClick={() => setNoelVolume(volume <= 0.02 ? 0.7 : 0)}
          title={volume <= 0.02 ? 'Bật lại tiếng' : 'Tắt tiếng nhanh'}
          className="cursor-pointer shrink-0"
        >
          {volume <= 0.02 ? (
            <VolumeX className="w-4 h-4 text-slate-400" />
          ) : (
            <Volume2 className="w-4 h-4 text-emerald-700" />
          )}
        </button>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(volume * 100)}
          onChange={(e) => setNoelVolume(Number(e.target.value) / 100)}
          aria-label="Âm lượng nhạc"
          className="flex-1 accent-emerald-700 cursor-pointer h-1.5"
        />
        <span className="font-mono text-[11px] font-bold text-slate-500 w-9 text-right">
          {Math.round(volume * 100)}%
        </span>
      </div>

      {/* Playlist theo Theme */}
      <div className="space-y-1 max-h-60 overflow-y-auto pr-1">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-1 pb-1">
          {t.playlistLabel} ({playlist.length} {t.tracksUnit})
        </div>
        {playlist.map((item, idx) => {
          const active = idx === trackIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (onSelectTrack) onSelectTrack(idx);
                else playNoelTrack(idx);
              }}
              className={`w-full text-left px-3 py-2 rounded-2xl border transition flex items-center justify-between gap-2 cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-emerald-50 to-orange-50/60 border-emerald-200 text-emerald-900'
                  : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-6 h-6 rounded-full text-[11px] font-mono font-bold flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <b className="block text-xs font-bold truncate">{item.title}</b>
                  <small className="block text-[10px] text-slate-500">{item.cat}</small>
                </div>
              </div>
              {active && musicOn && (
                <span className="text-[10px] font-extrabold text-orange-600 shrink-0">
                  {t.playingNow}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
