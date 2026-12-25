const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.65 + (i % 3) * 1.4) % 98}%`,
  size: 12 + (i % 4) * 4,
  dur: `${10 + (i % 6) * 2.5}s`,
  delay: `${-((i * 1.3) % 12)}s`,
  sway: `${(i % 2 === 0 ? 1 : -1) * (16 + (i % 5) * 6)}px`,
  opacity: 0.35 + (i % 4) * 0.14,
  glyph: i % 5 === 0 ? '✦' : i % 3 === 0 ? '❅' : '❄',
}));

const LIGHTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  color:
    i % 3 === 0
      ? 'bg-emerald-500 shadow-emerald-400/70'
      : i % 3 === 1
      ? 'bg-orange-500 shadow-orange-400/70'
      : 'bg-amber-400 shadow-amber-300/70',
  dur: `${1.6 + (i % 4) * 0.45}s`,
  delay: `${(i % 5) * 0.3}s`,
}));

/**
 * Hiệu ứng Giáng sinh (Noel): tuyết rơi nhẹ + dải đèn trang trí trên đầu trang.
 */
export default function NoelEffects({ enabled = true }) {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 z-30 pointer-events-none select-none overflow-hidden"
    >
      {/* Dải đèn Noel mảnh phía trên cùng */}
      <div className="w-full flex items-center justify-around px-4 pt-0.5">
        {LIGHTS.map((l) => (
          <span
            key={l.id}
            style={{ '--tdur': l.dur, '--tdelay': l.delay }}
            className={`mx-twinkle-dot w-2 h-2 rounded-full shadow-sm ${l.color}`}
          />
        ))}
      </div>

      {/* Tuyết rơi nhẹ nhàng */}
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
          className="mx-snowflake absolute text-sky-300 drop-shadow-[0_1px_2px_rgba(21,128,61,0.18)]"
        >
          {f.glyph}
        </span>
      ))}
    </div>
  );
}
