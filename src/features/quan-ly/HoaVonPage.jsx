import { useState } from 'react';
import PageHeader from '../../components/layout/PageHeader';
import { useLang } from '../../data/i18n';

const fmt = (n) => `${Math.round(Number(n) || 0).toLocaleString('vi-VN')}đ`;

export default function HoaVonPage() {
  const { lang, t } = useLang();
  const [fixedCost, setFixedCost] = useState(45000000);
  const [tuition, setTuition] = useState(3500000);
  const [varCost, setVarCost] = useState(1100000);

  const margin = Math.max(0, tuition - varCost);
  const breakEvenKids = margin > 0 ? Math.ceil(fixedCost / margin) : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.hvEyebrow}
        title={t.hvTitle}
        description={t.hvDesc}
      />

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-emerald-100 bg-white/95 p-6 space-y-4 shadow-xs">
          <label className="block text-sm font-bold text-slate-700">
            <span className="flex items-center justify-between gap-2">
              <span>{lang === 'en' ? 'Total fixed monthly cost (rent, base salaries...)' : 'Tổng chi phí cố định / tháng (thuê nhà, lương cứng...)'}</span>
              <span className="font-mono text-xs text-emerald-700">{fmt(fixedCost)}</span>
            </span>
            <input
              type="number"
              step={1000000}
              value={fixedCost}
              onChange={(e) => setFixedCost(Number(e.target.value) || 0)}
              className="mt-1.5 w-full px-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-emerald-600 focus:outline-none font-mono"
            />
          </label>
          <label className="block text-sm font-bold text-slate-700">
            <span className="flex items-center justify-between gap-2">
              <span>{lang === 'en' ? 'Average tuition + meal fee / child / month' : 'Học phí + tiền ăn thu trung bình / bé / tháng'}</span>
              <span className="font-mono text-xs text-emerald-700">{fmt(tuition)}</span>
            </span>
            <input
              type="number"
              step={100000}
              value={tuition}
              onChange={(e) => setTuition(Number(e.target.value) || 0)}
              className="mt-1.5 w-full px-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-emerald-600 focus:outline-none font-mono"
            />
          </label>
          <label className="block text-sm font-bold text-slate-700">
            <span className="flex items-center justify-between gap-2">
              <span>{lang === 'en' ? 'Variable cost / child / month (meals, materials...)' : 'Chi phí biến đổi / bé / tháng (tiền ăn, học liệu...)'}</span>
              <span className="font-mono text-xs text-emerald-700">{fmt(varCost)}</span>
            </span>
            <input
              type="number"
              step={100000}
              value={varCost}
              onChange={(e) => setVarCost(Number(e.target.value) || 0)}
              className="mt-1.5 w-full px-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-emerald-600 focus:outline-none font-mono"
            />
          </label>
        </div>

        <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/80 via-white to-orange-50/60 p-6 sm:p-8 flex flex-col justify-center gap-4 shadow-xs">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
              {lang === 'en' ? 'Estimated Break-Even Enrollment' : 'Số trẻ hòa vốn ước tính'}
            </span>
            <b className="block font-display text-5xl font-extrabold text-emerald-800 mt-1">
              {breakEvenKids} {lang === 'en' ? 'children' : 'bé'}
            </b>
          </div>
          <div className="text-sm text-slate-700 space-y-1">
            <p>{lang === 'en' ? 'Gross margin per child:' : 'Lợi nhuận gộp mỗi bé:'} <b className="font-mono">{fmt(margin)}</b></p>
            <p>{lang === 'en' ? 'Break-even revenue:' : 'Doanh thu tại điểm hòa vốn:'} <b className="font-mono">{fmt(breakEvenKids * tuition)}</b></p>
          </div>
        </div>
      </div>
    </div>
  );
}
