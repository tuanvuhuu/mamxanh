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

function PineTreeBackdrop({ className = '' }) {
  return (
    <svg
      viewBox="0 0 160 220"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon points="80,14 38,80 122,80" fill="#15803D" />
      <polygon points="80,52 26,132 134,132" fill="#16A34A" />
      <polygon points="80,96 14,186 146,186" fill="#15803D" />
      <rect x="68" y="186" width="24" height="28" rx="4" fill="#B45309" />
      {/* Ngôi sao & quả châu */}
      <circle cx="80" cy="14" r="7" fill="#FBBF24" />
      <circle cx="64" cy="68" r="5" fill="#EA580C" />
      <circle cx="98" cy="112" r="5" fill="#FBBF24" />
      <circle cx="52" cy="156" r="6" fill="#EA580C" />
      <circle cx="106" cy="162" r="5" fill="#FDE047" />
    </svg>
  );
}

/**
 * Hiệu ứng Giáng sinh (Noel):
 * - Dải đèn 4 màu
 * - Ông già Noel & Tuần lộc bay ngang bầu trời
 * - Background cây thông Noel dịu nhẹ hai góc
 * - Tuyết rơi đa lớp tối ưu GPU 60fps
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
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-emerald-50/45 via-sky-50/20 to-transparent" />

      {/* Cây thông Noel chìm làm background 2 góc */}
      <PineTreeBackdrop className="absolute -bottom-2 -left-4 w-36 h-48 sm:w-48 sm:h-64 opacity-[0.11]" />
      <PineTreeBackdrop className="hidden md:block absolute -bottom-2 right-12 w-40 h-52 opacity-[0.09]" />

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

      {/* Ông già Noel & Tuần lộc bay lướt nhẹ phía trên */}
      <div className="mx-santa-fly absolute top-[68px] left-0 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/75 border border-orange-100 shadow-xs text-sm sm:text-base">
        <span className="text-xs text-amber-500">✨</span>
        <span>🎅</span>
        <span>🛷</span>
        <span>🦌</span>
        <span>🦌</span>
      </div>

      {/* Trang trí góc trái dưới (desktop/tablet) */}
      <div className="hidden md:flex items-center gap-2 fixed bottom-4 left-4">
        <div className="flex items-center gap-1.5 rounded-full bg-white/95 border border-emerald-200 px-3 py-1.5 shadow-xs">
          <span className="text-base">🎄</span>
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
