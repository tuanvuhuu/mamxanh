import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { NAV_MENU } from '../../data/menu';

const CARD_THEMES = [
  {
    bg: 'from-orange-50/80 via-white to-amber-50/40 border-orange-100 hover:border-orange-300',
    icon: 'bg-orange-100/80 text-orange-700 border-orange-200',
    blob: 'bg-orange-200/30',
  },
  {
    bg: 'from-emerald-50/80 via-white to-teal-50/40 border-emerald-100 hover:border-emerald-300',
    icon: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
    blob: 'bg-emerald-200/30',
  },
  {
    bg: 'from-teal-50/75 via-white to-sky-50/40 border-teal-100 hover:border-teal-300',
    icon: 'bg-teal-100/80 text-teal-800 border-teal-200',
    blob: 'bg-teal-200/30',
  },
];

export default function QuanLyHubPage() {
  const ql = NAV_MENU.find((m) => m.id === 'quan-ly');
  const items = ql?.sub || [];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Quản lý & Vận hành · Mầm Xanh Preschool"
        title="Công cụ điều hành trường hằng ngày"
        description="Bảng tính lương, theo dõi học phí VietQR, điểm hòa vốn, lịch vận hành, hồ sơ và thực đơn bán trú — tất cả mở sẵn và lưu trực tiếp trên trình duyệt."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, idx) => {
          const Icon = Icons[item.icon] || Icons.FileText;
          const theme = CARD_THEMES[idx % CARD_THEMES.length];
          const inner = (
            <>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full ${theme.blob} transition-transform duration-300 group-hover:scale-125`}
              />
              <span
                className={`relative w-12 h-12 rounded-2xl border flex items-center justify-center shadow-xs ${theme.icon}`}
              >
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="relative text-lg font-extrabold text-slate-900 mt-2">
                {item.label}
              </h3>
              <p className="relative text-sm text-slate-600 leading-relaxed flex-1">
                {item.desc}
              </p>
              <span className="relative self-start inline-flex items-center gap-1.5 mt-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200 text-xs font-bold text-emerald-800 group-hover:bg-emerald-700 group-hover:text-white group-hover:border-emerald-700 transition">
                Mở công cụ →
              </span>
            </>
          );
          const cls = `group relative overflow-hidden rounded-3xl border bg-gradient-to-br p-5 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col gap-1.5 ${theme.bg}`;
          return item.to ? (
            <Link key={item.label} to={item.to} className={cls}>
              {inner}
            </Link>
          ) : (
            <a key={item.label} href={item.href} className={cls}>
              {inner}
            </a>
          );
        })}
      </div>
    </div>
  );
}
