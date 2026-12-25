/**
 * Watermark chìm logo Mầm Xanh Preschool trên tất cả các trang (tối ưu hiệu năng mobile).
 */
export default function PageWatermark() {
  return (
    <div
      aria-hidden="true"
      style={{ contain: 'strict' }}
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden flex items-center justify-center"
    >
      {/* Watermark trung tâm */}
      <div className="flex flex-col items-center justify-center opacity-[0.045] -rotate-12">
        <img
          src="/logo/logo.png"
          alt=""
          className="w-64 h-64 sm:w-96 sm:h-96 object-contain"
        />
        <span className="font-display text-xl sm:text-4xl font-extrabold tracking-widest text-emerald-900 uppercase mt-2">
          Mầm Xanh Preschool
        </span>
      </div>

      {/* Watermark góc trên phải & dưới trái (desktop) */}
      <img
        src="/logo/logo.png"
        alt=""
        className="hidden md:block absolute -top-10 -right-10 w-44 h-44 object-contain opacity-[0.03] rotate-12"
      />
      <img
        src="/logo/logo.png"
        alt=""
        className="hidden md:block absolute -bottom-10 -left-10 w-44 h-44 object-contain opacity-[0.03] -rotate-12"
      />
    </div>
  );
}
