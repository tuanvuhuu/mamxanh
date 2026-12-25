const FLAKES = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  left: `${(i * 2.85 + (i % 4) * 1.3) % 98}%`,
  size: 10 + (i % 5) * 4,
  dur: `${9 + (i % 7) * 2.2}s`,
  delay: `${-((i * 1.15) % 14)}s`,
  sway: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 6) * 6)}px`,
  opacity: i % 3 === 0 ? 0.65 : 0.38,
  blur: i % 4 === 0 ? 'blur-[0.5px]' : '',
  glyph: i % 6 === 0 ? '✦' : i % 3 === 0 ? '❅' : i % 2 === 0 ? '❄' : '•',
}));

const LIGHTS = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  color:
    i % 3 === 0
      ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]'
      : i % 3 === 1
      ? 'bg-orange-500 shadow-[0_0_8px_rgba(234,88,12,0.7)]'
      : 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
  dur: `${1.5 + (i % 4) * 0.4}s`,
  delay: `${(i % 5) * 0.28}s`,
}));

/**
 * Hiệu ứng Giáng sinh (Noel):
 * - Dây đèn nhấp nháy dọc mép trên
 * - Cành thông & quả châu trang trí 2 góc trên
 * - Tuyết rơi đa lớp mượt mà
 */
export default function NoelEffects({ enabled = true }) {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 z-30 pointer-events-none select-none overflow-hidden"
    >
      {/* Dải đèn Noel lấp lánh */}
      <div className="w-full flex items-center justify-around px-2 pt-0.5">
        {LIGHTS.map((l) => (
          <span
            key={l.id}
            style={{ '--tdur': l.dur, '--tdelay': l.delay }}
            className={`mx-twinkle-dot w-2 h-2 rounded-full ${l.color}`}
          />
        ))}
      </div>

      {/* Trang trí góc Noel nhẹ nhàng (góc trái & phải phía dưới) */}
      <div className="hidden sm:flex items-center gap-1.5 fixed bottom-4 left-4 opacity-75">
        <span className="text-xl drop-shadow-xs">🎄</span>
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/85 backdrop-blur border border-emerald-200 text-emerald-800 shadow-xs">
          Giáng sinh an lành · Mầm Xanh
        </span>
      </div>

      {/* Tuyết rơi đa lớp */}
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
          className={`mx-snowflake absolute text-sky-300 drop-shadow-[0_1px_2px_rgba(21,128,61,0.2)] ${f.blur}`}
        >
          {f.glyph}
        </span>
      ))}
    </div>
  );
}
