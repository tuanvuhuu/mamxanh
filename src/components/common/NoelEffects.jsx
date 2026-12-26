import { useEffect, useState } from 'react';

export const THEME_CONFIG = {
  noel: {
    id: 'noel',
    label: 'Noel',
    badge: 'Merry Christmas',
    scenes: Array.from({ length: 10 }, (_, i) => `/images/pinterest-noel-${i + 1}.jpg`),
    lights: ['bg-emerald-500', 'bg-orange-500', 'bg-amber-400', 'bg-rose-400'],
    particleColors: ['text-sky-400/80', 'text-amber-400/85'],
    glyphs: ['❄', '❅', '✦', '•'],
  },
  lunar: {
    id: 'lunar',
    label: 'Lunar New Year',
    badge: 'Happy Lunar New Year',
    scenes: Array.from({ length: 8 }, (_, i) => `/images/lunar-${i + 1}.jpg`),
    lights: ['bg-red-500', 'bg-amber-400', 'bg-orange-500', 'bg-rose-500'],
    particleColors: ['text-rose-400/85', 'text-amber-400/90'],
    glyphs: ['🌸', '✿', '✦', '•'],
  },
  nature: {
    id: 'nature',
    label: 'Nature',
    badge: 'Mầm Xanh Nature',
    scenes: Array.from({ length: 8 }, (_, i) => `/images/nature-${i + 1}.jpg`),
    lights: ['bg-emerald-500', 'bg-lime-500', 'bg-teal-400', 'bg-amber-300'],
    particleColors: ['text-emerald-500/80', 'text-amber-400/80'],
    glyphs: ['🍃', '🌿', '✦', '•'],
  },
};

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  mobile: i % 2 === 0,
  left: `${(i * 4.1 + (i % 3) * 1.3) % 96}%`,
  size: 11 + (i % 4) * 3,
  dur: `${10 + (i % 5) * 2.4}s`,
  delay: `${-((i * 1.35) % 12)}s`,
  sway: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 5)}px`,
  opacity: i % 3 === 0 ? 0.65 : 0.4,
}));

const LIGHTS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  mobile: i % 2 === 0,
  dur: `${1.7 + (i % 3) * 0.45}s`,
  delay: `${(i % 4) * 0.3}s`,
}));

/**
 * Hiệu ứng theo Theme (Noel, Lunar New Year, Nature):
 * - Slideshow ảnh nền HD 16:9 đổi ngẫu nhiên mỗi 10 giây (crossfade 1s)
 * - Hạt rơi & dải đèn theo từng chủ đề tối ưu GPU 60fps
 */
export default function NoelEffects({
  theme = 'noel',
  musicOn = false,
  trackTitle = '',
}) {
  const cfg = THEME_CONFIG[theme];
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    if (!cfg) return undefined;
    setSceneIdx(Math.floor(Math.random() * cfg.scenes.length));
    const id = window.setInterval(() => {
      setSceneIdx((prev) => {
        if (cfg.scenes.length <= 1) return 0;
        let next = prev;
        while (next === prev) {
          next = Math.floor(Math.random() * cfg.scenes.length);
        }
        return next;
      });
    }, 10000);
    return () => window.clearInterval(id);
  }, [theme]);

  if (!cfg) return null;

  return (
    <>
      {/* Slideshow ảnh nền HD (đổi ngẫu nhiên 10s/ảnh) */}
      <div
        aria-hidden="true"
        style={{ contain: 'strict' }}
        className="no-print fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
      >
        {cfg.scenes.map((src, idx) => (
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

      {/* Hạt rơi & dải đèn theo chủ đề */}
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
              className={`mx-twinkle-dot w-2 h-2 rounded-full ${
                cfg.lights[l.id % cfg.lights.length]
              } ${l.mobile ? 'inline-block' : 'hidden md:inline-block'}`}
            />
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2 fixed bottom-4 left-4">
          <div className="flex items-center gap-1.5 rounded-full bg-white/95 border border-emerald-200 px-3 py-1.5 shadow-xs">
            <span className="text-[11px] font-extrabold text-emerald-800">
              {cfg.badge}
            </span>
            {musicOn && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 border border-orange-200 max-w-[190px] truncate">
                ♪ {trackTitle || 'Music'}
              </span>
            )}
          </div>
        </div>

        {PARTICLES.map((p) => (
          <span
            key={p.id}
            style={{
              left: p.left,
              top: '-5vh',
              fontSize: `${p.size}px`,
              opacity: p.opacity,
              '--dur': p.dur,
              '--delay': p.delay,
              '--sway': p.sway,
            }}
            className={`mx-snowflake absolute ${
              cfg.particleColors[p.id % cfg.particleColors.length]
            } ${p.mobile ? 'inline-block' : 'hidden md:inline-block'}`}
          >
            {cfg.glyphs[p.id % cfg.glyphs.length]}
          </span>
        ))}
      </div>
    </>
  );
}
