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
 * Hiệu ứng Giáng sinh (Noel):
 * - Tranh màu nước Ông già Noel & Tuần lộc bay nhẹ ngang trời (mix-blend-multiply)
 * - Tranh màu nước Cây thông Noel dịu nhẹ hai góc dưới
 * - Dải đèn 4 màu & tuyết rơi đa lớp tối ưu GPU 60fps
 */
export default function NoelEffects({ enabled = true, musicOn = false, trackTitle = '' }) {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{ contain: 'strict' }}
      className="no-print fixed inset-0 z-30 pointer-events-none select-none overflow-hidden"
    >
      {/* Nền tuyết phủ chân trang nhẹ nhàng */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-emerald-50/50 via-sky-50/20 to-transparent" />

      {/* Cây thông Noel màu nước chìm hai góc dưới */}
      <img
        src="/images/christmas-tree.jpg"
        alt=""
        className="absolute -bottom-2 -left-4 w-36 sm:w-52 h-auto object-contain mix-blend-multiply opacity-20"
      />
      <img
        src="/images/christmas-tree.jpg"
        alt=""
        className="hidden md:block absolute -bottom-2 right-10 w-44 h-auto object-contain mix-blend-multiply opacity-[0.16]"
      />

      {/* Dải đèn Noel 4 màu dịu mắt */}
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

      {/* Tranh màu nước Ông già Noel & Tuần lộc bay lướt nhẹ phía trên */}
      <img
        src="/images/santa-sleigh.jpg"
        alt=""
        className="mx-santa-fly absolute top-[62px] left-0 w-36 sm:w-52 h-auto object-contain mix-blend-multiply opacity-90"
      />

      {/* Trang trí góc trái dưới (desktop/tablet) */}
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

      {/* Tuyết rơi & sao vàng tối ưu GPU */}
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
  );
}
