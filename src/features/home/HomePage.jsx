import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../../data/i18n';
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
  Award,
} from 'lucide-react';
import { MAM_XANH_CLASSES } from '../../data/classes';
import { getPastelTheme } from '../../data/pastelThemes';

const QUICK_TOOLS = [
  {
    to: '/kpi-2027',
    cat: 'KPI 2027',
    catEn: 'KPI 2027',
    group: 'admin',
    title: 'Nội quy & KPI Giáo viên 2027',
    titleEn: 'Teacher Rules & KPI 2027',
    desc: 'Số 10/QC-MX/2027 · Thang điểm 100, mức thưởng 1,5tr/1tr, danh sách 17 cô & checklist ngày.',
    descEn: '10/QC-MX/2027 · 100-pt rubric, bonus tiers, 17-teacher roster & daily checklist.',
    cta: 'Xem bảng KPI 2027',
    ctaEn: 'Open KPI 2027',
    icon: Award,
    tone: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
    cardBg: 'from-emerald-50/80 via-white to-orange-50/40 border-emerald-200 hover:border-emerald-400',
    blob: 'bg-emerald-200/30',
  },
  {
    to: '/van-hoa-quy-trinh',
    cat: 'Quản trị',
    catEn: 'Governance',
    group: 'admin',
    title: 'Văn hoá & Quy trình',
    titleEn: 'Culture & SOPs',
    desc: 'Khẩu hiệu, tầm nhìn, sứ mệnh, 5 giá trị cốt lõi, 10 quy tắc ứng xử và lịch ngày 5 vị trí.',
    descEn: 'Slogan, vision, mission, 5 core values, 10 rules of conduct, and daily schedules.',
    cta: 'Mở tài liệu',
    ctaEn: 'Open document',
    icon: HeartHandshake,
    tone: 'bg-orange-100/80 text-orange-700 border-orange-200',
    cardBg: 'from-orange-50/80 via-white to-amber-50/40 border-orange-100 hover:border-orange-300',
    blob: 'bg-orange-200/30',
  },
  {
    to: '/ke-hoach-nam',
    cat: 'Chuyên môn',
    catEn: 'Curriculum',
    group: 'edu',
    title: 'Kế hoạch năm học',
    titleEn: 'Annual Plan',
    desc: 'Phân phối chủ đề, sự kiện và yêu cầu cần đạt 9 tháng cho đủ 5 nhóm lớp.',
    descEn: 'Monthly themes, events, and 9-month learning targets for all 5 classes.',
    cta: 'Xem kế hoạch năm',
    ctaEn: 'View annual plan',
    icon: CalendarDays,
    tone: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
    cardBg: 'from-emerald-50/80 via-white to-teal-50/40 border-emerald-100 hover:border-emerald-300',
    blob: 'bg-emerald-200/30',
  },
  {
    to: '/ke-hoach-tuan',
    cat: 'Chuyên môn',
    catEn: 'Curriculum',
    group: 'edu',
    title: 'Kế hoạch tuần (T2–T6)',
    titleEn: 'Weekly Plan (Mon–Fri)',
    desc: 'Chỉnh sửa trực tiếp, có thanh Zoom & Toàn màn hình, xuất PDF và Word.',
    descEn: 'Inline editing, Zoom & Fullscreen mode, PDF & Excel template export.',
    cta: 'Mở kế hoạch tuần',
    ctaEn: 'Open weekly plan',
    icon: Table2,
    tone: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
    cardBg: 'from-emerald-50/80 via-white to-lime-50/40 border-emerald-100 hover:border-emerald-300',
    blob: 'bg-emerald-200/30',
  },
  {
    to: '/giao-an',
    cat: 'Chuyên môn',
    catEn: 'Curriculum',
    group: 'edu',
    title: 'Giáo án chi tiết & Xuất Word',
    titleEn: 'Lesson Plans & Word Export',
    desc: 'Soạn sẵn tiến trình từng ngày, mục tiêu YCCĐ và tải trực tiếp file Word.',
    descEn: 'Pre-built daily lesson flow, learning objectives, and direct Word download.',
    cta: 'Xem & tải giáo án',
    ctaEn: 'View & export',
    icon: FileText,
    tone: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
    cardBg: 'from-teal-50/70 via-white to-emerald-50/40 border-emerald-100 hover:border-emerald-300',
    blob: 'bg-teal-200/30',
  },
  {
    to: '/bang-luong',
    cat: 'Nhân sự',
    catEn: 'HR & Payroll',
    group: 'admin',
    title: 'Bảng tính lương tự động',
    titleEn: 'Automated Payroll',
    desc: 'Nhập ngày công, phụ cấp, thưởng – phạt, in phiếu lương & xuất Excel (.csv).',
    descEn: 'Track attendance, allowances, bonuses, print slips & export CSV.',
    cta: 'Mở bảng lương',
    ctaEn: 'Open payroll',
    icon: Wallet,
    tone: 'bg-orange-100/80 text-orange-700 border-orange-200',
    cardBg: 'from-amber-50/70 via-white to-orange-50/40 border-orange-100 hover:border-orange-300',
    blob: 'bg-amber-200/30',
  },
  {
    to: '/hoc-phi',
    cat: 'Tài chính',
    catEn: 'Finance',
    group: 'admin',
    title: 'Theo dõi học phí & VietQR',
    titleEn: 'Tuition & VietQR Tracker',
    desc: 'Quản lý thu học phí, tiền ăn, in phiếu báo kèm mã QR & xuất bảng kê.',
    descEn: 'Manage tuition, meal fees, print VietQR notices & export reports.',
    cta: 'Mở học phí',
    ctaEn: 'Open tuition',
    icon: QrCode,
    tone: 'bg-orange-100/80 text-orange-700 border-orange-200',
    cardBg: 'from-orange-50/70 via-white to-rose-50/30 border-orange-100 hover:border-orange-300',
    blob: 'bg-orange-200/30',
  },
  {
    to: '/cong-cu/thuc-don',
    cat: 'Bán trú',
    catEn: 'Nutrition',
    group: 'care',
    title: 'Thực đơn tuần & Dự giờ',
    titleEn: 'Weekly Menu & Observation',
    desc: 'Lên thực đơn 5 ngày có logo trường, phiếu dự giờ và nhận xét bé.',
    descEn: 'Plan 5-day branded meal menus, teacher observations, and student notes.',
    cta: 'Mở thực đơn',
    ctaEn: 'Open menu',
    icon: Utensils,
    tone: 'bg-teal-100/80 text-teal-800 border-teal-200',
    cardBg: 'from-teal-50/80 via-white to-sky-50/40 border-teal-100 hover:border-teal-300',
    blob: 'bg-teal-200/30',
  },
  {
    to: '/kho-cong-cu',
    cat: 'Học liệu',
    catEn: 'Materials',
    group: 'care',
    title: 'Kho công cụ & Học liệu',
    titleEn: 'Toolkits & Materials',
    desc: 'Giấy tiêu đề, giấy khen, chứng nhận, phiếu chữ cái, toán và thẻ Montessori.',
    descEn: 'Letterheads, awards, diplomas, worksheets, and Montessori learning cards.',
    cta: 'Mở kho công cụ',
    ctaEn: 'Open toolkits',
    icon: LayoutGrid,
    tone: 'bg-teal-100/80 text-teal-800 border-teal-200',
    cardBg: 'from-sky-50/60 via-white to-emerald-50/40 border-teal-100 hover:border-teal-300',
    blob: 'bg-sky-200/30',
  },
];

export default function HomePage() {
  const { lang, t } = useLang();
  const [toolFilter, setToolFilter] = useState('all');
  const TOOL_FILTERS = [
    { id: 'all', label: t.filterAll },
    { id: 'edu', label: t.filterEdu },
    { id: 'admin', label: t.filterAdmin },
    { id: 'care', label: t.filterCare },
  ];
  const visibleTools =
    toolFilter === 'all'
      ? QUICK_TOOLS
      : QUICK_TOOLS.filter((item) => item.group === toolFilter);

  return (
    <div className="space-y-10">
      {/* KPI 2027 Highlight Banner */}
      <section className="mx-soft-enter mx-soft-card rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50/90 via-white to-orange-50/80 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <span className="mx-gentle-float w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Award className="w-6 h-6" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[11px] font-extrabold uppercase tracking-wider">
                {lang === 'en' ? 'New · No. 10/QC-MX/2027' : 'Mới · Số 10/QC-MX/2027'}
              </span>
              <span className="text-xs font-bold text-emerald-800">
                {lang === 'en'
                  ? '08 Classes · 17 Teachers (08 Lead · 09 Assistants)'
                  : '08 lớp · 17 Giáo viên (08 chính · 09 phụ)'}
              </span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
              {lang === 'en'
                ? 'Teacher Rules & KPI Regulation 2027'
                : 'Nội quy & Quy chế KPI Giáo viên năm 2027'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {lang === 'en'
                ? '100-point rubric, performance bonus (1,500,000đ / 1,000,000đ), 17-teacher roster, daily checklist & 2027 roadmap.'
                : 'Thang điểm 100, mức thưởng hiệu suất (1.500.000đ / 1.000.000đ), danh sách 17 giáo viên, phiếu tự chấm & checklist hằng ngày.'}
            </p>
          </div>
        </div>
        <Link
          to="/kpi-2027"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-sm shrink-0 transition"
        >
          {lang === 'en' ? 'Open KPI 2027' : 'Xem ngay KPI 2027'}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* Hero */}
      <section className="mx-soft-enter mx-stagger-1 rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-orange-50/60 p-6 sm:p-10 shadow-sm grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600">
            {t.heroEyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-[1.15]">
            Mầm Xanh Preschool
            <span className="block text-emerald-700 mt-1">{t.heroSlogan}</span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
            {t.heroDesc}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/van-hoa-quy-trinh"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-sm transition"
            >
              {t.heroCta1}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/ke-hoach-tuan"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-sm transition"
            >
              {t.heroCta2}
            </Link>
            <Link
              to="/giao-an"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-emerald-50 text-slate-800 border border-slate-200 font-bold text-sm transition"
            >
              {t.heroCta3}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
          {[
            [t.kpi1Big, t.kpi1Sub, 'from-emerald-50/70 via-white to-teal-50/40 border-emerald-100'],
            [t.kpi2Big, t.kpi2Sub, 'from-orange-50/70 via-white to-amber-50/40 border-orange-100'],
            [t.kpi3Big, t.kpi3Sub, 'from-teal-50/70 via-white to-emerald-50/40 border-teal-100'],
            [t.kpi4Big, t.kpi4Sub, 'from-amber-50/70 via-white to-orange-50/40 border-orange-100'],
          ].map(([big, sub, tone]) => (
            <div key={big} className={`mx-soft-card rounded-3xl border bg-gradient-to-br p-5 shadow-xs ${tone}`}>
              <b className="font-display text-2xl font-extrabold text-emerald-800 block">{big}</b>
              <span className="text-xs sm:text-sm font-semibold text-slate-600 mt-1 block">{sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Nhóm lớp - Timeline uốn lượn */}
      <section>
        <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600">
          {t.classesEyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          {t.classesTitle}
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
              className="mx-wave-flow"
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
                  style={{ '--wave-delay': `${idx * 0.65}s` }}
                  className={`mx-soft-enter mx-stagger-${idx + 1} mx-card-wave group flex flex-col items-center ${isLow ? 'mt-12' : 'mt-0'}`}
                >
                  {/* Điểm mốc tròn trên đường uốn lượn */}
                  <div className="relative z-10 rounded-full bg-white ring-4 ring-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                    <div
                      className={`w-11 h-11 rounded-full border-2 flex items-center justify-center font-mono text-sm font-extrabold ${
                        getPastelTheme(idx).pill
                      }`}
                    >
                      0{idx + 1}
                    </div>
                  </div>
                  <div
                    className={`w-0.5 h-4 ${
                      c.tone === 'warm' ? 'bg-orange-300' : 'bg-emerald-300'
                    }`}
                  />
                  <Link
                    to={`/ke-hoach-tuan?age=${c.id}`}
                    className={`mx-soft-card w-full flex-1 rounded-3xl border bg-gradient-to-br p-4 shadow-xs flex flex-col gap-2 ${
                      getPastelTheme(idx).bg
                    }`}
                  >
                    <span
                      className={`self-start text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                        getPastelTheme(idx).pill
                      }`}
                    >
                      {lang === 'en' ? c.ageEn : c.age}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">{c.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed flex-1">
                      {lang === 'en' ? c.descEn : c.desc}
                    </p>
                    <span className="text-xs font-bold text-emerald-700 pt-1 inline-flex items-center gap-1 transition-transform duration-300 group-hover:translate-x-1">
                      {t.viewPlan}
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
              <div
                key={c.id}
                style={{ animationDelay: `${idx * 70}ms` }}
                className="mx-soft-enter relative pl-5"
              >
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
                  className={`block rounded-3xl border bg-gradient-to-br p-4 hover:shadow-sm transition ${getPastelTheme(idx).bg}`}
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
                      {lang === 'en' ? c.ageEn : c.age}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
                    {lang === 'en' ? c.descEn : c.desc}
                  </p>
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
              {t.toolsEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {t.toolsTitle}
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
          {visibleTools.map((item, idx) => {
            const Icon = item.icon;
            const theme = getPastelTheme(idx);
            const inner = (
              <>
                <span
                  aria-hidden="true"
                  className={`absolute -top-8 -right-8 w-28 h-28 rounded-full ${theme.blob} transition-transform duration-300 group-hover:scale-125`}
                />
                <div className="relative flex items-center justify-between gap-2">
                  <span className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${theme.icon}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/80 border border-slate-200/70 text-slate-600">
                    {lang === 'en' ? item.catEn : item.cat}
                  </span>
                </div>
                <h3 className="relative text-lg font-extrabold text-slate-900 mt-2">
                  {lang === 'en' ? item.titleEn : item.title}
                </h3>
                <p className="relative text-sm text-slate-600 leading-relaxed flex-1">
                  {lang === 'en' ? item.descEn : item.desc}
                </p>
                <span className="relative self-start inline-flex items-center gap-1.5 mt-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200 text-xs font-bold text-emerald-800 group-hover:bg-emerald-700 group-hover:text-white group-hover:border-emerald-700 transition-colors duration-200">
                  {lang === 'en' ? item.ctaEn : item.cta}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </>
            );
            const cls = `mx-soft-enter mx-soft-card group relative overflow-hidden rounded-3xl border bg-gradient-to-br p-5 shadow-xs flex flex-col gap-2 ${theme.bg}`;
            const style = { animationDelay: `${idx * 55}ms` };
            return item.to ? (
              <Link key={`${toolFilter}-${item.title}`} to={item.to} style={style} className={cls}>
                {inner}
              </Link>
            ) : (
              <a key={`${toolFilter}-${item.title}`} href={item.href} style={style} className={cls}>
                {inner}
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
