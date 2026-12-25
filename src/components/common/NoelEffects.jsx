const FLAKES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  mobile: i % 2 === 0, // Chỉ hiển thị 11 bông tuyết nhẹ trên mobile, 22 trên desktop
  left: `${(i * 4.5 + (i % 3) * 1.4) % 96}%`,
  size: 11 + (i % 4) * 3,
  dur: `${11 + (i % 5) * 2.5}s`,
  delay: `${-((i * 1.4) % 12)}s`,
  sway: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 5)}px`,
  opacity: i % 3 === 0 ? 0.55 : 0.35,
  glyph: i % 5 === 0 ? '✦' : i % 2 === 0 ? '❄' : '•',
}));

const LIGHTS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  mobile: i % 2 === 0,
  color:
    i % 3 === 0
      ? 'bg-emerald-500'
      : i % 3 === 1
      ? 'bg-orange-500'
      : 'bg-amber-400',
  dur: `${1.8 + (i % 3) * 0.5}s`,
  delay: `${(i % 4) * 0.35}s`,
}));

/**
 * Hiệu ứng Giáng sinh (Noel) tối ưu GPU 60fps cho cả mobile và desktop.
 */
export default function NoelEffects({ enabled = true }) {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{ contain: 'strict' }}
      className="no-print fixed inset-0 z-30 pointer-events-none select-none overflow-hidden"
    >
      {/* Dải đèn Noel nhẹ nhàng */}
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

      {/* Badge Noel góc dưới (chỉ hiện trên màn hình vừa/lớn) */}
      <div className="hidden md:flex items-center gap-1.5 fixed bottom-4 left-4 opacity-80">
        <span className="text-lg">🎄</span>
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/90 border border-emerald-200 text-emerald-800 shadow-xs">
          Giáng sinh an lành · Mầm Xanh
        </span>
      </div>

      {/* Tuyết rơi tối ưu GPU (không dùng blur/drop-shadow để tránh giật trên mobile) */}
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
          className={`mx-snowflake absolute text-sky-400/80 ${
            f.mobile ? 'inline-block' : 'hidden md:inline-block'
          }`}
        >
          {f.glyph}
        </span>
      ))}
    </div>
  );
}
