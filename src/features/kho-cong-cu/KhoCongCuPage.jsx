import * as Icons from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { NAV_MENU } from '../../data/menu';

export default function KhoCongCuPage() {
  const kho = NAV_MENU.find((m) => m.id === 'kho-cong-cu');
  const items = kho?.sub || [];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Kho công cụ & Học liệu · Mầm Xanh Preschool"
        title="Ấn phẩm, phiếu học tập & thẻ Montessori"
        description="Tất cả mẫu văn bản, giấy khen, chứng nhận, phiếu bài tập, tranh tô màu, tạo hình và thẻ học đều dùng ngay, tự lưu và xuất file mang logo trường."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const Icon = Icons[item.icon] || Icons.FileText;
          return (
            <a
              key={item.label}
              href={item.href}
              className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-emerald-500 hover:shadow-md transition flex flex-col gap-1.5"
            >
              <span className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mt-2">{item.label}</h3>
              <p className="text-sm text-slate-500 flex-1">{item.desc}</p>
              <span className="text-sm font-bold text-orange-600 pt-1">Mở công cụ →</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
