import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ZoomIn, ZoomOut, Maximize2, RotateCcw, Printer, X } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { MAM_XANH_CLASSES, SCHOOL_MONTHS } from '../../data/classes';
import { getKHN, getMonthData, pickAgeValue, getYCText } from '../../data/curriculumBridge';

const LV = [
  ['Thể chất', 'bg-emerald-50 text-emerald-800 border-emerald-200'],
  ['Tình cảm – xã hội', 'bg-orange-50 text-orange-800 border-orange-200'],
  ['Ngôn ngữ', 'bg-amber-50 text-amber-800 border-amber-200'],
  ['Nhận thức', 'bg-teal-50 text-teal-800 border-teal-200'],
  ['Nghệ thuật', 'bg-rose-50 text-rose-800 border-rose-200'],
];
const GOC = ['Góc phân vai', 'Góc xây dựng – lắp ghép', 'Góc nghệ thuật', 'Góc học tập – sách', 'Góc thiên nhiên – khám phá'];
const THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
const EDIT_KEY = 'mx-khtuan-edits-v1';

export default function KeHoachTuanPage() {
  const [params] = useSearchParams();
  const initAge = Number(params.get('age'));
  const [ageIdx, setAgeIdx] = useState(initAge >= 0 && initAge <= 4 ? initAge : 0);
  const [month, setMonth] = useState(9);
  const [weekIdx, setWeekIdx] = useState(0);
  const [className, setClassName] = useState('');
  const [zoom, setZoom] = useState(100);
  const [fullscreen, setFullscreen] = useState(false);
  const [edits, setEdits] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(EDIT_KEY) || '{}') || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(EDIT_KEY, JSON.stringify(edits));
    } catch {}
  }, [edits]);

  const khn = getKHN();
  const ageInfo = MAM_XANH_CLASSES[ageIdx] || MAM_XANH_CLASSES[0];
  const monthObj = getMonthData(ageIdx, month);
  const weeks = monthObj.w || [];
  const safeW = weekIdx < weeks.length ? weekIdx : 0;
  const wk = weeks[safeW] || { t: '', dt: [], hh: [], o: [], g: [], c: [] };
  const yearPlan = (khn.AGES?.[ageIdx]?.plan || []).find((p) => p.m === month);

  const cellKey = (slot) => `${ageIdx}-${month}-${safeW}-${slot}`;
  const getVal = (slot, fallback) => (cellKey(slot) in edits ? edits[cellKey(slot)] : fallback);
  const setVal = (slot, val) => setEdits((p) => ({ ...p, [cellKey(slot)]: val }));

  const resetWeek = () => {
    const prefix = `${ageIdx}-${month}-${safeW}-`;
    setEdits((p) => {
      const next = { ...p };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(prefix)) delete next[k];
      });
      return next;
    });
  };

  const renderTable = () => (
    <div
      style={{ fontSize: `${zoom}%` }}
      className="rounded-2xl border border-emerald-100 bg-white p-4 sm:p-6 shadow-sm space-y-4"
    >
      {/* Header bảng */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <img src="/logo/logo.png" alt="Logo" className="w-14 h-14 object-contain rounded-xl border border-emerald-100 p-1" />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
              Kế hoạch giáo dục tuần · Tháng {month} · {className || ageInfo.name} ({ageInfo.age})
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-900">
              Chủ đề: {yearPlan?.cd || 'Theo tháng'} · Nhánh: {pickAgeValue(wk.t, ageIdx)}
            </h2>
            <span className="inline-block mt-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-700 text-white">
              Mầm Xanh Preschool · Lạc Đạo – Hưng Yên
            </span>
          </div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-orange-300 to-orange-400 text-white px-4 py-2 text-center shadow-xs">
          <small className="block text-[10px] font-extrabold uppercase">Tuần</small>
          <b className="font-display text-2xl leading-none">{safeW + 1}</b>
          <small className="block text-[10px]">/ {weeks.length}</small>
        </div>
      </div>

      {/* Bảng nội dung */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[900px] text-xs sm:text-sm">
          <thead>
            <tr>
              <th className="w-36 p-2"></th>
              {THU.map((t) => (
                <th
                  key={t}
                  className="p-2.5 bg-emerald-100 text-emerald-900 font-extrabold border border-emerald-200 rounded-t-lg text-center"
                >
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th className="p-2.5 bg-[#E6F4EA] text-[#1E5631] border border-[#CBE8D4] text-left font-bold">
                Đón trẻ, trò chuyện
              </th>
              <td
                colSpan={5}
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => setVal('dt', e.currentTarget.innerText)}
                className="p-2.5 border border-slate-200 bg-white focus:outline-emerald-600"
              >
                {getVal('dt', (wk.dt || []).map((x) => pickAgeValue(x, ageIdx)).join('\n'))}
              </td>
            </tr>
            <tr>
              <th className="p-2.5 bg-[#E6F4EA] text-[#1E5631] border border-[#CBE8D4] text-left font-bold">
                Thể dục sáng
              </th>
              <td
                colSpan={5}
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => setVal('td', e.currentTarget.innerText)}
                className="p-2.5 border border-slate-200 bg-white focus:outline-emerald-600"
              >
                {getVal('td', (monthObj.td || '').replace(/ ; /g, ' · '))}
              </td>
            </tr>
            <tr>
              <th className="p-2.5 bg-emerald-100 text-emerald-900 border border-emerald-200 text-left font-bold">
                Hoạt động học
              </th>
              {(wk.hh || []).map((h, i) => {
                const lv = LV[h[0]] || LV[0];
                const code = pickAgeValue(h[1], ageIdx);
                const title = pickAgeValue(h[2], ageIdx);
                return (
                  <td
                    key={i}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setVal(`hh-${i}`, e.currentTarget.innerText)}
                    className="p-2.5 border border-slate-200 align-top bg-white space-y-1 focus:outline-emerald-600"
                  >
                    <span className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${lv[1]}`}>
                      {lv[0]}
                    </span>
                    <div className="font-bold text-slate-900">{title}</div>
                    <div className="text-[11px] font-semibold text-orange-700">YCCĐ {code}</div>
                    <div className="text-[11px] text-slate-500">{getYCText(code, ageIdx).slice(0, 90)}</div>
                  </td>
                );
              })}
            </tr>
            <tr>
              <th className="p-2.5 bg-[#E6F4EA] text-[#1E5631] border border-[#CBE8D4] text-left font-bold">
                Hoạt động ngoài trời
              </th>
              {(wk.o || []).map((o, i) => (
                <td
                  key={i}
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setVal(`o-${i}`, e.currentTarget.innerText)}
                  className="p-2.5 border border-slate-200 align-top bg-white focus:outline-emerald-600"
                >
                  {getVal(`o-${i}`, pickAgeValue(o, ageIdx).replace(/ ; /g, '\n'))}
                </td>
              ))}
            </tr>
            <tr>
              <th className="p-2.5 bg-[#E6F4EA] text-[#1E5631] border border-[#CBE8D4] text-left font-bold">
                Hoạt động góc
              </th>
              <td colSpan={5} className="p-2.5 border border-slate-200 bg-white">
                <div className="grid grid-cols-5 gap-2">
                  {(wk.g || []).map((g, i) => (
                    <div key={i} className="text-xs">
                      <b className="block text-emerald-800">{GOC[i]}</b>
                      <span className="text-slate-600">{pickAgeValue(g, ageIdx)}</span>
                    </div>
                  ))}
                </div>
              </td>
            </tr>
            <tr>
              <th className="p-2.5 bg-[#FFEDD5] text-[#9A3412] border border-[#FED7AA] text-left font-bold">
                Hoạt động chiều
              </th>
              {(wk.c || []).map((c, i) => (
                <td
                  key={i}
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setVal(`c-${i}`, e.currentTarget.innerText)}
                  className="p-2.5 border border-slate-200 align-top bg-white focus:outline-emerald-600"
                >
                  {getVal(`c-${i}`, pickAgeValue(c, ageIdx))}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Chuyên môn · Mầm Xanh Preschool"
        title="Kế hoạch tuần (5 nhóm lớp)"
        description="Bấm vào ô bất kỳ trên bảng để chỉnh sửa theo lớp mình; dữ liệu tự động lưu trên trình duyệt."
      />

      {/* Bộ lọc 5 lớp / tháng / tuần */}
      <div className="no-print rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase text-slate-400 w-full sm:w-20">Độ tuổi</span>
          {MAM_XANH_CLASSES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setAgeIdx(c.id);
                setWeekIdx(0);
              }}
              className={`px-3.5 py-2 rounded-xl border text-center transition cursor-pointer ${
                ageIdx === c.id
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500'
              }`}
            >
              <b className="block text-sm">{c.short}</b>
              <small className={`block text-[11px] ${ageIdx === c.id ? 'text-emerald-100' : 'text-slate-500'}`}>
                {c.age}
              </small>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase text-slate-400 w-full sm:w-20">Tháng</span>
          {SCHOOL_MONTHS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMonth(m);
                setWeekIdx(0);
              }}
              className={`px-3 py-1.5 rounded-full border text-sm font-bold cursor-pointer transition ${
                month === m
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-500'
              }`}
            >
              Tháng {m}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase text-slate-400 w-full sm:w-20">Tuần</span>
          {weeks.map((w, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setWeekIdx(i)}
              className={`px-3.5 py-2 rounded-xl border text-left cursor-pointer transition ${
                safeW === i
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500'
              }`}
            >
              <b className="block text-sm">Tuần {i + 1}</b>
              <small className={`block text-[11px] ${safeW === i ? 'text-emerald-100' : 'text-slate-500'}`}>
                {pickAgeValue(w.t, ageIdx)}
              </small>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-extrabold uppercase text-slate-400 w-full sm:w-20" htmlFor="mx-lop">
            Tên lớp
          </label>
          <input
            id="mx-lop"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="Ví dụ: Dew 1, Leaf 2, Cloud 1, River, Mountain"
            className="flex-1 max-w-md px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
          />
        </div>
      </div>

      {/* Thanh Zoom & Công cụ */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-emerald-50/50 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-slate-500 mr-1">Thu phóng:</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(75, z - 10))}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white hover:border-emerald-500 cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs font-bold text-emerald-800 w-12 text-center">{zoom}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(140, z + 10))}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white hover:border-emerald-500 cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(100)}
            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-xs font-bold hover:border-emerald-500 cursor-pointer"
          >
            100%
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Toàn màn hình
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            In / PDF
          </button>
          <button
            type="button"
            onClick={resetWeek}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Khôi phục gợi ý
          </button>
        </div>
      </div>

      {renderTable()}

      {fullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 p-4 flex flex-col">
          <div className="flex items-center justify-between text-white mb-3">
            <b className="font-display text-lg">
              {ageInfo.name} · Tháng {month} · Tuần {safeW + 1}
            </b>
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-bold cursor-pointer"
            >
              <X className="w-4 h-4" />
              Đóng
            </button>
          </div>
          <div className="flex-1 overflow-auto">{renderTable()}</div>
        </div>
      )}
    </div>
  );
}
