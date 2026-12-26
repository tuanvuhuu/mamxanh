import { useState, useEffect } from 'react';
import { Plus, FileDown, Sparkles, Printer, Check, Trash2 } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { useLang } from '../../data/i18n';

const KEY = 'rmonos-tuition-v1';
const BANK_KEY = 'rmonos-hocphi';
const DEFAULTS = {
  thang: new Date().toISOString().slice(0, 7),
  rows: [
    { id: 1, ten: 'Nguyễn Gia Bảo', lop: 'Dew 1', hocPhi: 3200000, tienAn: 1100000, giamTru: 0, daNop: 4300000 },
    { id: 2, ten: 'Trần Bảo Ngọc', lop: 'Leaf 1', hocPhi: 3200000, tienAn: 1100000, giamTru: 300000, daNop: 0 },
    { id: 3, ten: 'Lê Minh Khang', lop: 'Cloud 1', hocPhi: 3500000, tienAn: 1100000, giamTru: 0, daNop: 2000000 },
    { id: 4, ten: 'Phạm Thảo Vy', lop: 'River', hocPhi: 3600000, tienAn: 1050000, giamTru: 0, daNop: 0 },
  ],
};
const BANKS = ['VCB - Vietcombank', 'TCB - Techcombank', 'MB - MB Bank', 'BIDV - BIDV', 'ICB - VietinBank', 'ACB - ACB', 'TPB - TPBank', 'VPB - VPBank'];
const fmt = (n) => `${Math.round(Number(n) || 0).toLocaleString('vi-VN')}đ`;

export default function HocPhiPage() {
  const { lang, t } = useLang();
  const [st, setSt] = useState(() => {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || 'null');
      return d && Array.isArray(d.rows) ? d : DEFAULTS;
    } catch {
      return DEFAULTS;
    }
  });
  const [bank, setBank] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(BANK_KEY) || '{}') || {};
    } catch {
      return {};
    }
  });
  const [slipId, setSlipId] = useState(null);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {}
  }, [st]);
  useEffect(() => {
    try { localStorage.setItem(BANK_KEY, JSON.stringify(bank)); } catch {}
  }, [bank]);

  const calc = (r) => {
    const phaiThu = Math.max(0, (Number(r.hocPhi) || 0) + (Number(r.tienAn) || 0) - (Number(r.giamTru) || 0));
    const conThieu = Math.max(0, phaiThu - (Number(r.daNop) || 0));
    return { phaiThu, conThieu };
  };

  const updateRow = (id, k, v) =>
    setSt((p) => ({ ...p, rows: p.rows.map((r) => (r.id === id ? { ...r, [k]: v } : r)) }));

  const totals = st.rows.reduce(
    (acc, r) => {
      const c = calc(r);
      return { phai: acc.phai + c.phaiThu, da: acc.da + (Number(r.daNop) || 0), thieu: acc.thieu + c.conThieu };
    },
    { phai: 0, da: 0, thieu: 0 }
  );
  const pct = totals.phai > 0 ? Math.round((totals.da / totals.phai) * 100) : 0;
  const slipRow = st.rows.find((r) => r.id === slipId);

  const exportCsv = () => {
    const lines = [['STT', 'Ho ten be', 'Lop', 'Hoc phi', 'Tien an', 'Giam tru', 'Phai thu', 'Da nop', 'Con thieu']];
    st.rows.forEach((r, i) => {
      const c = calc(r);
      lines.push([i + 1, r.ten, r.lop, r.hocPhi, r.tienAn, r.giamTru, c.phaiThu, r.daNop, c.conThieu]);
    });
    const csv = '\uFEFF' + lines.map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = `hoc-phi-${st.thang || 'mam-xanh'}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={lang === 'en' ? 'Management · Finance' : 'Quản lý · Tài chính'}
        title={t.hpTitle}
        description={
          lang === 'en'
            ? 'Manage tuition, meal fees, and discounts by class; auto-generate VietQR payment notices and export Excel (.csv).'
            : 'Quản lý học phí, tiền ăn, giảm trừ theo lớp; tự động tạo phiếu báo kèm mã VietQR và xuất bảng kê Excel (.csv).'
        }
      />

      {/* Bank Info */}
      <div className="no-print rounded-3xl border border-emerald-100 bg-white/95 p-4 sm:p-5 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="text-xs font-bold text-slate-600 block">
          Ngân hàng nhận học phí
          <select
            value={bank.nganhang || ''}
            onChange={(e) => setBank((p) => ({ ...p, nganhang: e.target.value }))}
            className="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          >
            <option value="">Chọn ngân hàng</option>
            {BANKS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-bold text-slate-600 block">
          Số tài khoản
          <input
            value={bank.stk || ''}
            onChange={(e) => setBank((p) => ({ ...p, stk: e.target.value.replace(/\D/g, '') }))}
            placeholder="Nhập số tài khoản trường"
            className="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
          />
        </label>
        <label className="text-xs font-bold text-slate-600 block">
          Chủ tài khoản
          <input
            value={bank.chutk || ''}
            onChange={(e) => setBank((p) => ({ ...p, chutk: e.target.value.toUpperCase() }))}
            placeholder="VIẾT HOA KHÔNG DẤU"
            className="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </label>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/40 p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-500">{lang === 'en' ? 'Total Due' : 'Tổng phải thu'}</span>
          <b className="block font-display text-2xl font-extrabold text-emerald-800">{fmt(totals.phai)}</b>
        </div>
        <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/40 p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-500">
            {lang === 'en' ? `Collected (${pct}%)` : `Đã thu (${pct}%)`}
          </span>
          <b className="block font-display text-2xl font-extrabold text-emerald-800">{fmt(totals.da)}</b>
        </div>
        <div className="rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50/80 via-white to-amber-50/40 p-5 shadow-xs">
          <span className="text-xs font-bold text-orange-700">{lang === 'en' ? 'Remaining' : 'Còn phải thu'}</span>
          <b className="block font-display text-2xl font-extrabold text-orange-700">{fmt(totals.thieu)}</b>
        </div>
      </div>

      {/* Actions */}
      <div className="no-print flex flex-wrap items-center gap-3 rounded-3xl border border-emerald-100 bg-white/95 p-4 sm:p-5 shadow-xs">
        <label className="text-xs font-bold text-slate-600 flex items-center gap-2">
          Kỳ học phí
          <input
            type="month"
            value={st.thang}
            onChange={(e) => setSt((p) => ({ ...p, thang: e.target.value }))}
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-sm"
          />
        </label>
        <button
          type="button"
          onClick={() =>
            setSt((p) => ({
              ...p,
              rows: [...p.rows, { id: Date.now(), ten: 'Bé mới', lop: 'Dew 1', hocPhi: 3200000, tienAn: 1100000, giamTru: 0, daNop: 0 }],
            }))
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Thêm học sinh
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
              <th className="py-2.5 px-3 text-left">Họ tên bé</th>
              <th className="py-2.5 px-3 text-left">Lớp</th>
              <th className="py-2.5 px-3 text-right">Học phí</th>
              <th className="py-2.5 px-3 text-right">Tiền ăn</th>
              <th className="py-2.5 px-3 text-right">Giảm trừ</th>
              <th className="py-2.5 px-3 text-right">Phải thu</th>
              <th className="py-2.5 px-3 text-right">Đã nộp</th>
              <th className="py-2.5 px-3 text-right">Còn thiếu</th>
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
                      value={r.lop}
                      onChange={(e) => updateRow(r.id, 'lop', e.target.value)}
                      className="w-24 px-2 py-1 rounded border border-transparent hover:border-slate-200 focus:border-emerald-500 focus:outline-none"
                    />
                  </td>
                  {['hocPhi', 'tienAn', 'giamTru'].map((k) => (
                    <td key={k} className="py-2 px-2 text-right">
                      <input
                        type="number"
                        value={r[k]}
                        onChange={(e) => updateRow(r.id, k, Number(e.target.value) || 0)}
                        className="w-24 text-right font-mono px-2 py-1 rounded border border-transparent hover:border-slate-200 focus:border-emerald-500 focus:outline-none"
                      />
                    </td>
                  ))}
                  <td className="py-2 px-3 text-right font-mono font-bold">{fmt(c.phaiThu)}</td>
                  <td className="py-2 px-2 text-right">
                    <input
                      type="number"
                      value={r.daNop}
                      onChange={(e) => updateRow(r.id, 'daNop', Number(e.target.value) || 0)}
                      className="w-24 text-right font-mono px-2 py-1 rounded border border-transparent hover:border-slate-200 focus:border-emerald-500 focus:outline-none"
                    />
                  </td>
                  <td className={`py-2 px-3 text-right font-mono font-extrabold ${c.conThieu === 0 ? 'text-emerald-700' : 'text-orange-600'}`}>
                    {c.conThieu === 0 ? 'Đã đủ' : fmt(c.conThieu)}
                  </td>
                  <td className="py-2 px-3 text-center whitespace-nowrap space-x-1">
                    <button
                      type="button"
                      onClick={() => setSlipId(r.id)}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold hover:border-emerald-500 cursor-pointer"
                    >
                      Phiếu &amp; QR
                    </button>
                    <button
                      type="button"
                      onClick={() => updateRow(r.id, 'daNop', c.phaiThu)}
                      className="p-1.5 rounded-lg border border-slate-200 text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                      title="Đánh dấu đã đủ"
                    >
                      <Check className="w-3.5 h-3.5" />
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

      {/* Phiếu báo học phí + VietQR */}
      {slipRow && (
        <div className="rounded-2xl border-2 border-emerald-600 bg-white p-6 shadow-md space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-slate-200 pb-3">
            <div className="flex items-center gap-3">
              <img src="/logo/logo.png" alt="Logo" className="h-10 w-10 object-contain" />
              <b className="font-display text-lg">Mầm Xanh Preschool</b>
            </div>
            <span className="font-display font-extrabold text-emerald-700">THÔNG BÁO HỌC PHÍ {st.thang}</span>
          </div>
          <p className="text-sm">
            Học sinh: <b>{slipRow.ten}</b> · Lớp: <b>{slipRow.lop}</b>
          </p>
          {(() => {
            const c = calc(slipRow);
            const bankCode = (bank.nganhang || '').split(' - ')[0].trim();
            const amount = c.conThieu > 0 ? c.conThieu : c.phaiThu;
            const addInfo = `HP ${slipRow.ten} ${slipRow.lop} ${st.thang}`;
            return (
              <div className="flex flex-wrap gap-6 items-start">
                <div className="grid grid-cols-2 flex-1 min-w-[240px] max-w-md gap-2 text-sm">
                  <span>Học phí:</span><b className="text-right font-mono">{fmt(slipRow.hocPhi)}</b>
                  <span>Tiền ăn / bán trú:</span><b className="text-right font-mono">{fmt(slipRow.tienAn)}</b>
                  <span>Giảm trừ:</span><b className="text-right font-mono">-{fmt(slipRow.giamTru)}</b>
                  <span>Đã nộp:</span><b className="text-right font-mono">{fmt(slipRow.daNop)}</b>
                  <span className="font-extrabold text-orange-600 border-t pt-2">CẦN THANH TOÁN:</span>
                  <b className="text-right font-mono font-extrabold text-orange-600 border-t pt-2">{fmt(c.conThieu)}</b>
                </div>
                <div>
                  {bankCode && bank.stk ? (
                    <img
                      src={`https://img.vietqr.io/image/${encodeURIComponent(bankCode)}-${encodeURIComponent(bank.stk)}-compact2.png?amount=${amount}&addInfo=${encodeURIComponent(addInfo)}&accountName=${encodeURIComponent(bank.chutk || '')}`}
                      alt="Mã VietQR"
                      className="w-44 rounded-xl border border-slate-200"
                    />
                  ) : (
                    <p className="text-xs text-slate-500 max-w-xs">
                      Chọn Ngân hàng và nhập Số tài khoản trường ở khung trên để tự động hiện mã VietQR.
                    </p>
                  )}
                </div>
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
              In thông báo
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
