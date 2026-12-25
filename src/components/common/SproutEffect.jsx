/**
 * SVG Mầm Xanh mọc lớn dần mượt mà (pure CSS transform/opacity 60fps).
 */
export function SproutSvg({ className = 'w-12 h-12', delay = '0s' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      style={{ '--sdelay': delay }}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Mô đất nhỏ */}
      <ellipse cx="50" cy="84" rx="26" ry="7" fill="#D97706" fillOpacity="0.25" />
      <path
        d="M28 84 C36 76, 64 76, 72 84 Z"
        fill="#EA580C"
        fillOpacity="0.75"
      />

      {/* Thân mầm vươn lên */}
      <path
        d="M50 82 C50 68, 49 52, 50 36"
        stroke="#15803D"
        strokeWidth="5"
        strokeLinecap="round"
        className="mx-sprout-stem"
      />

      {/* Lá trái */}
      <path
        d="M50 56 C38 56, 26 48, 28 38 C36 36, 46 44, 50 56 Z"
        fill="#22C55E"
        stroke="#15803D"
        strokeWidth="2"
        className="mx-sprout-leaf-l"
      />

      {/* Lá phải */}
      <path
        d="M50 50 C62 50, 74 42, 72 32 C64 30, 54 38, 50 50 Z"
        fill="#16A34A"
        stroke="#15803D"
        strokeWidth="2"
        className="mx-sprout-leaf-r"
      />

      {/* Nụ hoa cam ấm ở đỉnh */}
      <circle
        cx="50"
        cy="31"
        r="6"
        fill="#EA580C"
        className="mx-sprout-bud"
      />
      <circle
        cx="50"
        cy="31"
        r="2.5"
        fill="#FDE047"
        className="mx-sprout-bud"
      />
    </svg>
  );
}

/**
 * Huy hiệu Mầm Xanh mọc lớn dần ở góc phải dưới màn hình (không che nội dung).
 */
export default function SproutCornerBadge() {
  return (
    <div
      aria-hidden="true"
      className="no-print fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 pointer-events-none select-none flex items-center gap-2 rounded-2xl border border-emerald-200 bg-white/90 px-2.5 py-1.5 shadow-sm"
    >
      <SproutSvg className="w-9 h-9 shrink-0" />
      <div className="hidden sm:block leading-tight pr-1">
        <span className="block text-[11px] font-extrabold text-emerald-800">
          Ươm mầm lớn khôn
        </span>
        <span className="block text-[10px] font-semibold text-orange-600">
          Mầm Xanh Preschool
        </span>
      </div>
    </div>
  );
}
