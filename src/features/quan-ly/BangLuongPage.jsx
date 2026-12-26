import { useState, useEffect } from 'react';
import { Plus, FileDown, Sparkles, Printer, Trash2 } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import MoneyInput from '../../components/common/MoneyInput';
import { useLang } from '../../data/i18n';

const KEY = 'rmonos-payroll-v1';
const DEFAULTS = {
  thang: new Date().toISOString().slice(0, 7),
  congChuan: 26,
  tyLeBH: 10.5,
  rows: [
    { id: 1, ten: 'Nguyễn Thị Lan', chucVu: 'Giáo viên chính', luongCB: 8500000, phuCap: 1200000, cong: 26, thuong: 500000, phat: 0 },
    { id: 2, ten: 'Trần Minh Anh', chucVu: 'Giáo viên phụ', luongCB: 7000000, phuCap: 900000, cong: 25, thuong: 300000, phat: 0 },
    { id: 3, ten: 'Lê Thu Hà', chucVu: 'Bảo mẫu', luongCB: 6200000, phuCap: 700000, cong: 26, thuong: 200000, phat: 0 },
    { id: 4, ten: 'Phạm Thị Mai', chucVu: 'Cấp dưỡng / Bếp', luongCB: 6500000, phuCap: 800000, cong: 24, thuong: 200000, phat: 100000 },
  ],
};

const fmt = (n) => `${Math.round(Number(n) || 0).toLocaleString('vi-VN')}đ`;

export default function BangLuongPage() {
  const { lang, t } = useLang();
  const [st, setSt] = useState(() => {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || 'null');
      return d && Array.isArray(d.rows) ? d : DEFAULTS;
    } catch {
      return DEFAULTS;
    }
  });
  const [slipId, setSlipId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(st));
    } catch {}
  }, [st]);

  const calc = (r) => {
    const cc = Math.max(1, Number(st.congChuan) || 26);
    const luongCong = (Number(r.luongCB) || 0) * ((Number(r.cong) || 0) / cc);
    const tongThuNhap = luongCong + (Number(r.phuCap) || 0) + (Number(r.thuong) || 0);
    const bh = (Number(r.luongCB) || 0) * ((Number(st.tyLeBH) || 0) / 100);
    const thucLinh = Math.max(0, tongThuNhap - bh - (Number(r.phat) || 0));
    return { luongCong: Math.round(luongCong), bh: Math.round(bh), thucLinh: Math.round(thucLinh) };
  };

  const updateRow = (id, key, val) =>
    setSt((p) => ({
      ...p,
      rows: p.rows.map((r) => (r.id === id ? { ...r, [key]: val } : r)),
    }));

  const exportCsv = () => {
    const lines = [['STT', 'Ho ten', 'Chuc vu', 'Luong CB', 'Phu cap', 'Ngay cong', 'Thuong', 'Khau tru', 'Bao hiem', 'Thuc linh']];
    st.rows.forEach((r, i) => {
      const c = calc(r);
      lines.push([i + 1, r.ten, r.chucVu, r.luongCB, r.phuCap, r.cong, r.thuong, r.phat, c.bh, c.thucLinh]);
    });
    const csv = '\uFEFF' + lines.map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = `bang-luong-${st.thang || 'mam-xanh'}.csv`;
    a.click();
  };

  const totals = st.rows.reduce(
    (acc, r) => {
      const c = calc(r);
      return { bh: acc.bh + c.bh, quy: acc.quy + c.thucLinh };
    },
    { bh: 0, quy: 0 }
  );

  const slipRow = st.rows.find((r) => r.id === slipId);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={lang === 'en' ? 'Management · HR & Payroll' : 'Quản lý · Nhân sự'}
        title={t.blTitle}
        description={
          lang === 'en'
            ? 'Enter attendance days, allowances, bonuses & deductions; auto-calculate insurance, net pay, print salary slips & export CSV.'
            : 'Nhập ngày công, phụ cấp, thưởng – khấu trừ; tự động tính bảo hiểm, thực lĩnh, in phiếu lương và xuất Excel (.csv).'
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/40 p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-500">{lang === 'en' ? 'Staff Count' : 'Nhân sự'}</span>
          <b className="block font-display text-2xl font-extrabold text-emerald-800">
            {st.rows.length} {lang === 'en' ? 'staff' : 'người'}
          </b>
        </div>
        <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/40 p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-500">
            {lang === 'en' ? `Total Insurance (${st.tyLeBH}%)` : `Tổng bảo hiểm (${st.tyLeBH}%)`}
          </span>
          <b className="block font-display text-2xl font-extrabold text-emerald-800">{fmt(totals.bh)}</b>
        </div>
        <div className="rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50/80 via-white to-amber-50/40 p-5 shadow-xs">
          <span className="text-xs font-bold text-orange-700">
            {lang === 'en' ? 'Total Net Payroll' : 'Tổng quỹ thực lĩnh'}
          </span>
          <b className="block font-display text-2xl font-extrabold text-orange-700">{fmt(totals.quy)}</b>
        </div>
      </div>

      {/* Config & Actions */}
      <div className="no-print flex flex-wrap items-center gap-3 rounded-3xl border border-emerald-100 bg-white/95 p-4 sm:p-5 shadow-xs">
        <label className="text-xs font-bold text-slate-600 flex items-center gap-2">
          Tháng lương
          <input
            type="month"
            value={st.thang}
            onChange={(e) => setSt((p) => ({ ...p, thang: e.target.value }))}
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-sm"
          />
        </label>
        <label className="text-xs font-bold text-slate-600 flex items-center gap-2">
          Công chuẩn
          <input
            type="number"
            min={1}
            max={31}
            value={st.congChuan}
            onChange={(e) => setSt((p) => ({ ...p, congChuan: Number(e.target.value) || 26 }))}
            className="w-16 px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm"
          />
        </label>
        <label className="text-xs font-bold text-slate-600 flex items-center gap-2">
          BH (%)
          <input
            type="number"
            step="0.5"
            min={0}
            max={35}
            value={st.tyLeBH}
            onChange={(e) => setSt((p) => ({ ...p, tyLeBH: Number(e.target.value) || 0 }))}
            className="w-16 px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm"
          />
        </label>
        <button
          type="button"
          onClick={() =>
            setSt((p) => ({
              ...p,
              rows: [
                ...p.rows,
                { id: Date.now(), ten: 'Nhân sự mới', chucVu: 'Giáo viên', luongCB: 7000000, phuCap: 800000, cong: p.congChuan, thuong: 0, phat: 0 },
              ],
            }))
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Thêm nhân sự
        </button>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-600 text-white text-xs font-bold cursor-pointer"
        >
          <FileDown className="w-4 h-4" />
          Xuất Excel (.csv)
        </button>
        {st.rows.length === 0 && (
          <button
            type="button"
            onClick={() => setSt(DEFAULTS)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-orange-200 bg-orange-50 text-orange-700 text-xs font-bold cursor-pointer hover:bg-orange-100"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Gợi ý
          </button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-3xl border border-emerald-100 bg-white/95 shadow-xs overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[920px]">
          <thead>
            <tr className="bg-emerald-50 text-slate-800 border-b border-slate-200">
              <th className="py-2.5 px-3 text-left">#</th>
              <th className="py-2.5 px-3 text-left">Họ tên</th>
              <th className="py-2.5 px-3 text-left">Chức vụ</th>
              <th className="py-2.5 px-3 text-right">Lương CB</th>
              <th className="py-2.5 px-3 text-right">Phụ cấp</th>
              <th className="py-2.5 px-3 text-right">Công</th>
              <th className="py-2.5 px-3 text-right">Thưởng</th>
              <th className="py-2.5 px-3 text-right">Khấu trừ</th>
              <th className="py-2.5 px-3 text-right">Bảo hiểm</th>
              <th className="py-2.5 px-3 text-right">Thực lĩnh</th>
              <th className="py-2.5 px-3 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {st.rows.map((r, idx) => {
              const c = calc(r);
              return (
                <tr key={r.id} className="border-b border-slate-100">
                  <td className="py-2 px-3 text-slate-400 font-mono">{idx + 1}</td>
                  <td className="py-2 px-3">
                    <input
                      value={r.ten}
                      onChange={(e) => updateRow(r.id, 'ten', e.target.value)}
                      className="w-40 px-2 py-1 rounded border border-transparent hover:border-slate-200 focus:border-emerald-500 focus:outline-none font-semibold"
                    />
                  </td>
                  <td className="py-2 px-3">
                    <input
                      value={r.chucVu}
                      onChange={(e) => updateRow(r.id, 'chucVu', e.target.value)}
                      className="w-36 px-2 py-1 rounded border border-transparent hover:border-slate-200 focus:border-emerald-500 focus:outline-none"
                    />
                  </td>
                  {['luongCB', 'phuCap', 'cong', 'thuong', 'phat'].map((k) => (
                    <td key={k} className="py-2 px-2 text-right">
                      {k === 'cong' ? (
                        <input
                          type="number"
                          value={r[k]}
                          onChange={(e) => updateRow(r.id, k, Number(e.target.value) || 0)}
                          className="w-14 text-right font-mono px-2 py-1 rounded border border-transparent hover:border-slate-200 focus:border-emerald-500 focus:outline-none"
                        />
                      ) : (
                        <MoneyInput
                          value={r[k]}
                          onChange={(val) => updateRow(r.id, k, val)}
                          className="w-28 text-right font-mono px-2 py-1 rounded border border-transparent hover:border-slate-200 focus:border-emerald-500 focus:outline-none"
                        />
                      )}
                    </td>
                  ))}
                  <td className="py-2 px-3 text-right font-mono text-slate-500">{fmt(c.bh)}</td>
                  <td className="py-2 px-3 text-right font-mono font-extrabold text-emerald-700">{fmt(c.thucLinh)}</td>
                  <td className="py-2 px-3 text-center whitespace-nowrap space-x-1">
                    <button
                      type="button"
                      onClick={() => setSlipId(r.id)}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold hover:border-emerald-500 cursor-pointer"
                    >
                      Phiếu
                    </button>
                    <button
                      type="button"
                      onClick={() => setSt((p) => ({ ...p, rows: p.rows.filter((x) => x.id !== r.id) }))}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 cursor-pointer"
                      aria-label="Xóa"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Phiếu lương */}
      {slipRow && (
        <div className="rounded-2xl border-2 border-emerald-600 bg-white p-6 shadow-md space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-slate-200 pb-3">
            <div className="flex items-center gap-3">
              <img src="/logo/logo.png" alt="Logo" className="h-10 w-10 object-contain" />
              <b className="font-display text-lg">Mầm Xanh Preschool</b>
            </div>
            <span className="font-display font-extrabold text-emerald-700">PHIẾU LƯƠNG THÁNG {st.thang}</span>
          </div>
          <p className="text-sm">
            Họ và tên: <b>{slipRow.ten}</b> · Chức vụ: <b>{slipRow.chucVu}</b>
          </p>
          {(() => {
            const c = calc(slipRow);
            return (
              <div className="grid grid-cols-2 max-w-md gap-2 text-sm">
                <span>Lương theo công ({slipRow.cong}/{st.congChuan} ngày):</span>
                <b className="text-right font-mono">{fmt(c.luongCong)}</b>
                <span>Phụ cấp:</span>
                <b className="text-right font-mono">{fmt(slipRow.phuCap)}</b>
                <span>Thưởng:</span>
                <b className="text-right font-mono">{fmt(slipRow.thuong)}</b>
                <span>Bảo hiểm ({st.tyLeBH}%):</span>
                <b className="text-right font-mono">-{fmt(c.bh)}</b>
                <span>Khấu trừ khác:</span>
                <b className="text-right font-mono">-{fmt(slipRow.phat)}</b>
                <span className="font-extrabold text-orange-600 border-t pt-2">THỰC LĨNH:</span>
                <b className="text-right font-mono font-extrabold text-orange-600 border-t pt-2">{fmt(c.thucLinh)}</b>
              </div>
            );
          })()}
          <div className="no-print flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              In phiếu lương
            </button>
            <button
              type="button"
              onClick={() => setSlipId(null)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
