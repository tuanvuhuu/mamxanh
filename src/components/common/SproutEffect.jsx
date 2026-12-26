import { useLang } from '../../data/i18n';

/**
 * Logo Mầm Xanh với hiệu ứng lớn dần nhẹ nhàng (dùng chính logo.png sắc nét).
 */
export function SproutSvg({ className = 'w-10 h-10' }) {
  return (
    <img
      src="/logo/logo.png"
      alt=""
      aria-hidden="true"
      className={`mx-logo-grow object-contain ${className}`}
    />
  );
}

/**
 * Huy hiệu Mầm Xanh ở góc phải dưới màn hình (không che nội dung).
 */
export default function SproutCornerBadge() {
  const { t } = useLang();
  return (
    <div
      aria-hidden="true"
      className="no-print fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 pointer-events-none select-none flex items-center gap-2 rounded-2xl border border-emerald-200 bg-white/95 px-2.5 py-1.5 shadow-sm"
    >
      <SproutSvg className="w-8 h-8 shrink-0" />
      <div className="hidden sm:block leading-tight pr-1">
        <span className="block text-[11px] font-extrabold text-emerald-800">
          {t.sproutTitle}
        </span>
        <span className="block text-[10px] font-semibold text-orange-600">
          Mầm Xanh Preschool
        </span>
      </div>
    </div>
  );
}
