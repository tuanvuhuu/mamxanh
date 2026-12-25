import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { NAV_MENU } from '../../data/menu';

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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const Icon = Icons[item.icon] || Icons.FileText;
          const inner = (
            <>
              <span className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 border border-orange-200 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mt-2">{item.label}</h3>
              <p className="text-sm text-slate-500 flex-1">{item.desc}</p>
              <span className="text-sm font-bold text-emerald-700 pt-1">Mở công cụ →</span>
            </>
          );
          const cls =
            'rounded-2xl border border-slate-200 bg-white p-5 hover:border-emerald-500 hover:shadow-md transition flex flex-col gap-1.5';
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
