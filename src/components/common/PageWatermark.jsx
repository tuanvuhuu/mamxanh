/**
 * Watermark chìm logo Mầm Xanh Preschool trên tất cả các trang (pointer-events-none).
 */
export default function PageWatermark() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden flex items-center justify-center"
    >
      {/* Ánh sáng nền nhẹ */}
      <div className="absolute w-[520px] h-[520px] rounded-full bg-gradient-to-br from-emerald-100/25 via-transparent to-orange-100/25 blur-3xl" />

      {/* Watermark trung tâm */}
      <div className="flex flex-col items-center justify-center opacity-[0.045] -rotate-12">
        <img
          src="/logo/logo.png"
          alt=""
          className="w-72 h-72 sm:w-96 sm:h-96 object-contain"
        />
        <span className="font-display text-2xl sm:text-4xl font-extrabold tracking-widest text-emerald-900 uppercase mt-2">
          Mầm Xanh Preschool
        </span>
      </div>

      {/* Watermark góc trên phải & dưới trái */}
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
