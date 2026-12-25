import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  CalendarDays,
  Table2,
  FileText,
  Wallet,
  QrCode,
  Utensils,
  LayoutGrid,
  ArrowRight,
} from 'lucide-react';
import { MAM_XANH_CLASSES } from '../../data/classes';

const QUICK_TOOLS = [
  {
    to: '/van-hoa-quy-trinh',
    cat: 'Quản trị',
    group: 'admin',
    title: 'Văn hoá & Quy trình',
    desc: 'Khẩu hiệu, tầm nhìn, sứ mệnh, 5 giá trị cốt lõi, 10 quy tắc ứng xử và lịch ngày 5 vị trí.',
    cta: 'Mở tài liệu',
    icon: HeartHandshake,
    tone: 'bg-orange-100/80 text-orange-700 border-orange-200',
    cardBg: 'from-orange-50/80 via-white to-amber-50/40 border-orange-100 hover:border-orange-300',
    blob: 'bg-orange-200/30',
  },
  {
    to: '/ke-hoach-nam',
    cat: 'Chuyên môn',
    group: 'edu',
    title: 'Kế hoạch năm học',
    desc: 'Phân phối chủ đề, sự kiện và yêu cầu cần đạt 9 tháng cho đủ 5 nhóm lớp.',
    cta: 'Xem kế hoạch năm',
    icon: CalendarDays,
    tone: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
    cardBg: 'from-emerald-50/80 via-white to-teal-50/40 border-emerald-100 hover:border-emerald-300',
    blob: 'bg-emerald-200/30',
  },
  {
    to: '/ke-hoach-tuan',
    cat: 'Chuyên môn',
    group: 'edu',
    title: 'Kế hoạch tuần (T2–T6)',
    desc: 'Chỉnh sửa trực tiếp, có thanh Zoom & Toàn màn hình, xuất PDF và Word.',
    cta: 'Mở kế hoạch tuần',
    icon: Table2,
    tone: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
    cardBg: 'from-emerald-50/80 via-white to-lime-50/40 border-emerald-100 hover:border-emerald-300',
    blob: 'bg-emerald-200/30',
  },
  {
    to: '/giao-an',
    cat: 'Chuyên môn',
    group: 'edu',
    title: 'Giáo án chi tiết & Xuất Word',
    desc: 'Soạn sẵn tiến trình từng ngày, mục tiêu YCCĐ và tải trực tiếp file Word.',
    cta: 'Xem & tải giáo án',
    icon: FileText,
    tone: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
    cardBg: 'from-teal-50/70 via-white to-emerald-50/40 border-emerald-100 hover:border-emerald-300',
    blob: 'bg-teal-200/30',
  },
  {
    to: '/bang-luong',
    cat: 'Nhân sự',
    group: 'admin',
    title: 'Bảng tính lương tự động',
    desc: 'Nhập ngày công, phụ cấp, thưởng – phạt, in phiếu lương & xuất Excel (.csv).',
    cta: 'Mở bảng lương',
    icon: Wallet,
    tone: 'bg-orange-100/80 text-orange-700 border-orange-200',
    cardBg: 'from-amber-50/70 via-white to-orange-50/40 border-orange-100 hover:border-orange-300',
    blob: 'bg-amber-200/30',
  },
  {
    to: '/hoc-phi',
    cat: 'Tài chính',
    group: 'admin',
    title: 'Theo dõi học phí & VietQR',
    desc: 'Quản lý thu học phí, tiền ăn, in phiếu báo kèm mã QR & xuất bảng kê.',
    cta: 'Mở học phí',
    icon: QrCode,
    tone: 'bg-orange-100/80 text-orange-700 border-orange-200',
    cardBg: 'from-orange-50/70 via-white to-rose-50/30 border-orange-100 hover:border-orange-300',
    blob: 'bg-orange-200/30',
  },
  {
    to: '/cong-cu/thuc-don',
    cat: 'Bán trú',
    group: 'care',
    title: 'Thực đơn tuần & Dự giờ',
    desc: 'Lên thực đơn 5 ngày có logo trường, phiếu dự giờ và nhận xét bé.',
    cta: 'Mở thực đơn',
    icon: Utensils,
    tone: 'bg-teal-100/80 text-teal-800 border-teal-200',
    cardBg: 'from-teal-50/80 via-white to-sky-50/40 border-teal-100 hover:border-teal-300',
    blob: 'bg-teal-200/30',
  },
  {
    to: '/kho-cong-cu',
    cat: 'Học liệu',
    group: 'care',
    title: 'Kho công cụ & Học liệu',
    desc: 'Giấy tiêu đề, giấy khen, chứng nhận, phiếu chữ cái, toán và thẻ Montessori.',
    cta: 'Mở kho công cụ',
    icon: LayoutGrid,
    tone: 'bg-teal-100/80 text-teal-800 border-teal-200',
    cardBg: 'from-sky-50/60 via-white to-emerald-50/40 border-teal-100 hover:border-teal-300',
    blob: 'bg-sky-200/30',
  },
];

const TOOL_FILTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'edu', label: 'Chuyên môn' },
  { id: 'admin', label: 'Quản trị & Tài chính' },
  { id: 'care', label: 'Bán trú & Học liệu' },
];

export default function HomePage() {
  const [toolFilter, setToolFilter] = useState('all');
  const visibleTools =
    toolFilter === 'all'
      ? QUICK_TOOLS
      : QUICK_TOOLS.filter((t) => t.group === toolFilter);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-orange-50/60 p-6 sm:p-10 shadow-sm grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600">
            Cổng điều hành nội bộ · Lạc Đạo – Hưng Yên
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-[1.15]">
            Mầm Xanh Preschool
            <span className="block text-emerald-700 mt-1">Nơi ươm mầm nhân cách &amp; tài năng</span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
            Toàn bộ kế hoạch năm học, kế hoạch tuần, giáo án chi tiết cho 5 nhóm lớp cùng bộ khung văn hoá – quy trình và công cụ quản lý trường đều mở sẵn để giáo viên và quản lý sử dụng ngay.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/van-hoa-quy-trinh"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-sm transition"
            >
              Văn hoá &amp; Quy trình
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/ke-hoach-tuan"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-sm transition"
            >
              Kế hoạch tuần (5 lớp)
            </Link>
            <Link
              to="/giao-an"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-emerald-50 text-slate-800 border border-slate-200 font-bold text-sm transition"
            >
              Giáo án chi tiết
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
          {[
            ['5 nhóm lớp', 'Dew · Leaf · Cloud · River · Mountain', 'from-emerald-50/70 via-white to-teal-50/40 border-emerald-100'],
            ['9 tháng học', 'Tháng 9 – Tháng 5 (35 tuần)', 'from-orange-50/70 via-white to-amber-50/40 border-orange-100'],
            ['5 vị trí', 'Quy trình & lịch ngày chuẩn hoá', 'from-teal-50/70 via-white to-emerald-50/40 border-teal-100'],
            ['100% nội bộ', 'Mở sẵn toàn bộ, tự lưu trên máy', 'from-amber-50/70 via-white to-orange-50/40 border-orange-100'],
          ].map(([big, sub, tone]) => (
            <div key={big} className={`rounded-3xl border bg-gradient-to-br p-5 shadow-xs ${tone}`}>
              <b className="font-display text-2xl font-extrabold text-emerald-800 block">{big}</b>
              <span className="text-xs sm:text-sm font-semibold text-slate-600 mt-1 block">{sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Nhóm lớp - Timeline uốn lượn */}
      <section>
        <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600">
          Hệ thống lớp học Mầm Xanh Preschool
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Lộ trình 5 nhóm lớp · Chọn để xem kế hoạch &amp; giáo án
        </h2>

        {/* Desktop: Timeline uốn lượn ngang */}
        <div className="hidden lg:block relative mt-6 pt-2">
          {/* Đường sóng uốn lượn SVG nối 5 mốc */}
          <svg
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            className="w-full h-24 pointer-events-none select-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mx-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EA580C" />
                <stop offset="45%" stopColor="#16A34A" />
                <stop offset="100%" stopColor="#15803D" />
              </linearGradient>
            </defs>
            <path
              d="M 100,82 C 200,82 200,30 300,30 C 400,30 400,82 500,82 C 600,82 600,30 700,30 C 800,30 800,82 900,82"
              fill="none"
              stroke="url(#mx-wave-grad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="10 8"
              opacity="0.45"
            />
            <path
              d="M 100,82 C 200,82 200,30 300,30 C 400,30 400,82 500,82 C 600,82 600,30 700,30 C 800,30 800,82 900,82"
              fill="none"
              stroke="url(#mx-wave-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="grid grid-cols-5 gap-4 -mt-20 relative z-10">
            {MAM_XANH_CLASSES.map((c, idx) => {
              const isLow = idx % 2 === 0;
              return (
                <div
                  key={c.id}
                  className={`flex flex-col items-center ${isLow ? 'mt-12' : 'mt-0'}`}
                >
                  {/* Điểm mốc tròn trên đường uốn lượn */}
                  <div
                    className={`w-11 h-11 rounded-full border-2 ring-4 ring-white shadow-sm flex items-center justify-center font-mono text-sm font-extrabold ${
                      c.tone === 'warm'
                        ? 'bg-gradient-to-br from-orange-50 to-orange-100 border-orange-300 text-orange-700'
                        : 'bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-300 text-emerald-700'
                    }`}
                  >
                    0{idx + 1}
                  </div>
                  <div
                    className={`w-0.5 h-4 ${
                      c.tone === 'warm' ? 'bg-orange-300' : 'bg-emerald-300'
                    }`}
                  />
                  <Link
                    to={`/ke-hoach-tuan?age=${c.id}`}
                    className={`w-full flex-1 rounded-3xl border bg-gradient-to-br p-4 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col gap-2 ${
                      c.tone === 'warm'
                        ? 'from-orange-50/70 via-white to-amber-50/40 border-orange-100 hover:border-orange-300'
                        : 'from-emerald-50/70 via-white to-teal-50/40 border-emerald-100 hover:border-emerald-300'
                    }`}
                  >
                    <span
                      className={`self-start text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        c.tone === 'warm'
                          ? 'bg-orange-50 text-orange-700 border border-orange-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {c.age}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">{c.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed flex-1">
                      {c.desc}
                    </p>
                    <span className="text-xs font-bold text-emerald-700 pt-1">
                      Xem kế hoạch →
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet: Timeline dọc */}
        <div className="lg:hidden relative mt-5 pl-6 space-y-4">
          <div
            aria-hidden="true"
            className="absolute left-[19px] top-4 bottom-4 w-1 rounded-full bg-gradient-to-b from-orange-500 via-emerald-500 to-emerald-700"
          />
          {MAM_XANH_CLASSES.map((c, idx) => {
            const isWarm = c.tone === 'warm';
            return (
              <div key={c.id} className="relative pl-5">
                <span
                  className={`absolute -left-6 top-4 w-9 h-9 rounded-full border-2 ring-4 ring-white shadow-xs flex items-center justify-center font-mono text-xs font-extrabold ${
                    isWarm
                      ? 'bg-orange-50 border-orange-300 text-orange-700'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  }`}
                >
                  0{idx + 1}
                </span>
                <Link
                  to={`/ke-hoach-tuan?age=${c.id}`}
                  className="block rounded-2xl border border-slate-200 bg-white p-4 hover:border-emerald-500 hover:shadow-sm transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-slate-900">
                      {idx + 1}. {c.name}
                    </h3>
                    <span
                      className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        c.tone === 'warm'
                          ? 'bg-orange-50 text-orange-700 border border-orange-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {c.age}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">{c.desc}</p>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Kho công cụ nhanh - Thẻ bo tròn mềm mại pastel */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600">
              Kho tài liệu &amp; công cụ nội bộ
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Mở ra là dùng ngay
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl bg-slate-100/80 p-1">
            {TOOL_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setToolFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  toolFilter === f.id
                    ? 'bg-white text-emerald-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
          {visibleTools.map((t) => {
            const Icon = t.icon;
            const inner = (
              <>
                <span
                  aria-hidden="true"
                  className={`absolute -top-8 -right-8 w-28 h-28 rounded-full ${t.blob} transition-transform duration-300 group-hover:scale-125`}
                />
                <div className="relative flex items-center justify-between gap-2">
                  <span className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-xs ${t.tone}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/80 border border-slate-200/70 text-slate-600">
                    {t.cat}
                  </span>
                </div>
                <h3 className="relative text-lg font-extrabold text-slate-900 mt-2">
                  {t.title}
                </h3>
                <p className="relative text-sm text-slate-600 leading-relaxed flex-1">
                  {t.desc}
                </p>
                <span className="relative self-start inline-flex items-center gap-1.5 mt-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200 text-xs font-bold text-emerald-800 group-hover:bg-emerald-700 group-hover:text-white group-hover:border-emerald-700 transition">
                  {t.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </>
            );
            const cls = `group relative overflow-hidden rounded-3xl border bg-gradient-to-br p-5 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col gap-2 ${t.cardBg}`;
            return t.to ? (
              <Link key={t.title} to={t.to} className={cls}>
                {inner}
              </Link>
            ) : (
              <a key={t.title} href={t.href} className={cls}>
                {inner}
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
