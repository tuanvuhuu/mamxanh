import { useEffect, useState } from 'react';

const BG_SCENES = [
  '/images/christmas-bg-hd.jpg',
  '/images/santa-sleigh.jpg',
  '/images/christmas-bg-2.jpg',
  '/images/christmas-bg-3.jpg',
  '/images/christmas-bg-4.jpg',
  '/images/christmas-bg-5.jpg',
  '/images/christmas-bg-6.jpg',
  '/images/christmas-bg-7.jpg',
  '/images/christmas-bg-8.jpg',
  '/images/christmas-bg-9.jpg',
  '/images/christmas-bg-3.jpg',
  '/images/christmas-bg-4.jpg',
  '/images/christmas-bg-5.jpg',
  '/images/christmas-bg-6.jpg',
  '/images/christmas-bg-7.jpg',
  '/images/christmas-bg-8.jpg',
  '/images/christmas-bg-9.jpg',
];

const FLAKES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  mobile: i % 2 === 0, // 12 bông tuyết nhẹ trên mobile, 24 trên desktop
  left: `${(i * 4.1 + (i % 3) * 1.3) % 96}%`,
  size: 11 + (i % 4) * 3,
  dur: `${10 + (i % 5) * 2.4}s`,
  delay: `${-((i * 1.35) % 12)}s`,
  sway: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 5)}px`,
  opacity: i % 3 === 0 ? 0.65 : 0.38,
  color: i % 6 === 0 ? 'text-amber-400/85' : 'text-sky-400/80',
  glyph: i % 6 === 0 ? '✦' : i % 4 === 0 ? '❅' : i % 2 === 0 ? '❄' : '•',
}));

const LIGHTS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  mobile: i % 2 === 0,
  color:
    i % 4 === 0
      ? 'bg-emerald-500'
      : i % 4 === 1
      ? 'bg-orange-500'
      : i % 4 === 2
      ? 'bg-amber-400'
      : 'bg-rose-400',
  dur: `${1.7 + (i % 3) * 0.45}s`,
  delay: `${(i % 4) * 0.3}s`,
}));

/**
 * Theme Giáng sinh (Noel):
 * - Slideshow ảnh nền HD chuyển cảnh crossfade mượt mỗi 5 giây
 * - Dải đèn 4 màu & tuyết rơi tối ưu GPU 60fps
 * - Badge trạng thái nhạc Noel
 */
export default function NoelEffects({ enabled = true, musicOn = false, trackTitle = '' }) {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    if (!enabled || BG_SCENES.length <= 1) return undefined;
    const id = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % BG_SCENES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Slideshow ảnh nền Giáng sinh HD (chuyển mượt 5s/ảnh) */}
      <div
        aria-hidden="true"
        style={{ contain: 'strict' }}
        className="no-print fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
      >
        {BG_SCENES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`mx-bg-pan absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              idx === sceneIdx ? 'opacity-[0.52]' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/30" />
      </div>

      {/* Lớp tuyết rơi & dải đèn phía trên */}
      <div
        aria-hidden="true"
        style={{ contain: 'strict' }}
        className="no-print fixed inset-0 z-30 pointer-events-none select-none overflow-hidden"
      >
        <div className="w-full flex items-center justify-around px-3 pt-0.5">
          {LIGHTS.map((l) => (
            <span
              key={l.id}
              style={{ '--tdur': l.dur, '--tdelay': l.delay }}
              className={`mx-twinkle-dot w-2 h-2 rounded-full ${l.color} ${
                l.mobile ? 'inline-block' : 'hidden md:inline-block'
              }`}
            />
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2 fixed bottom-4 left-4">
          <div className="flex items-center gap-1.5 rounded-full bg-white/95 border border-emerald-200 px-3 py-1.5 shadow-xs">
            <span className="text-[11px] font-extrabold text-emerald-800">
              Merry Christmas
            </span>
            {musicOn && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 border border-orange-200 max-w-[190px] truncate">
                ♪ {trackTitle || 'Christmas Music'}
              </span>
            )}
          </div>
        </div>

        {FLAKES.map((f) => (
          <span
            key={f.id}
            style={{
              left: f.left,
              top: '-5vh',
              fontSize: `${f.size}px`,
              opacity: f.opacity,
              '--dur': f.dur,
              '--delay': f.delay,
              '--sway': f.sway,
            }}
            className={`mx-snowflake absolute ${f.color} ${
              f.mobile ? 'inline-block' : 'hidden md:inline-block'
            }`}
          >
            {f.glyph}
          </span>
        ))}
      </div>
    </>
  );
}
