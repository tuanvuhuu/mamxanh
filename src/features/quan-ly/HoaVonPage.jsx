import { useState } from 'react';
import PageHeader from '../../components/layout/PageHeader';

const fmt = (n) => `${Math.round(Number(n) || 0).toLocaleString('vi-VN')}đ`;

export default function HoaVonPage() {
  const [fixedCost, setFixedCost] = useState(45000000);
  const [tuition, setTuition] = useState(3500000);
  const [varCost, setVarCost] = useState(1100000);

  const margin = Math.max(0, tuition - varCost);
  const breakEvenKids = margin > 0 ? Math.ceil(fixedCost / margin) : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Quản lý · Tài chính"
        title="Tính điểm hòa vốn trường mầm non"
        description="Ước tính nhanh số trẻ tối thiểu cần tuyển để bù đắp chi phí cố định hằng tháng."
      />

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
          <label className="block text-sm font-bold text-slate-700">
            Tổng chi phí cố định / tháng (thuê nhà, lương cứng, điện nước...)
            <input
              type="number"
              step={1000000}
              value={fixedCost}
              onChange={(e) => setFixedCost(Number(e.target.value) || 0)}
              className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono"
            />
          </label>
          <label className="block text-sm font-bold text-slate-700">
            Học phí + tiền ăn thu trung bình / bé / tháng
            <input
              type="number"
              step={100000}
              value={tuition}
              onChange={(e) => setTuition(Number(e.target.value) || 0)}
              className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono"
            />
          </label>
          <label className="block text-sm font-bold text-slate-700">
            Chi phí biến đổi / bé / tháng (tiền ăn, học liệu, hoa hồng...)
            <input
              type="number"
              step={100000}
              value={varCost}
              onChange={(e) => setVarCost(Number(e.target.value) || 0)}
              className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono"
            />
          </label>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-orange-50/50 p-6 flex flex-col justify-center gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
              Số trẻ hòa vốn ước tính
            </span>
            <b className="block font-display text-5xl font-extrabold text-emerald-800 mt-1">
              {breakEvenKids} bé
            </b>
          </div>
          <div className="text-sm text-slate-700 space-y-1">
            <p>Lợi nhuận gộp mỗi bé: <b className="font-mono">{fmt(margin)}</b></p>
            <p>Doanh thu tại điểm hòa vốn: <b className="font-mono">{fmt(breakEvenKids * tuition)}</b></p>
          </div>
        </div>
      </div>
    </div>
  );
}
