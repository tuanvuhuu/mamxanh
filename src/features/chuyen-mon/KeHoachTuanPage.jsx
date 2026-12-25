import { useRef, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FileDown, Maximize2, Printer, RotateCcw, Upload, X, ZoomIn, ZoomOut } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import CurriculumFilterBar, {
  formatShortDate,
  getMonthWeekRanges,
} from '../../components/common/CurriculumFilterBar';
import { MAM_XANH_CLASSES } from '../../data/classes';
import { getKHN, getMonthData, pickAgeValue, getYCText } from '../../data/curriculumBridge';
import { downloadWeekPlanTemplate, parseWeekPlanUpload } from '../../utils/planTemplate';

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
const UPLOADED_KEY = 'mx-khtuan-uploaded-v1';

export default function KeHoachTuanPage() {
  const [params] = useSearchParams();
  const initAge = Number(params.get('age'));
  const [ageIdx, setAgeIdx] = useState(initAge >= 0 && initAge <= 4 ? initAge : 0);
  const [month, setMonth] = useState(9);
  const [weekIdx, setWeekIdx] = useState(0);
  const [className, setClassName] = useState('');
  const [zoom, setZoom] = useState(100);
  const [fullscreen, setFullscreen] = useState(false);
  const [notice, setNotice] = useState(null);
  const fileRef = useRef(null);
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

  const [uploadedWeeks, setUploadedWeeks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(UPLOADED_KEY) || '{}') || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(UPLOADED_KEY, JSON.stringify(uploadedWeeks));
    } catch {}
  }, [uploadedWeeks]);

  const khn = getKHN();
  const ageInfo = MAM_XANH_CLASSES[ageIdx] || MAM_XANH_CLASSES[0];
  const monthObj = getMonthData(ageIdx, month);
  const weeks = monthObj.w || [];
  const safeW = weekIdx < weeks.length ? weekIdx : 0;
  const wk = weeks[safeW] || { t: '', dt: [], hh: [], o: [], g: [], c: [] };
  const yearPlan = (khn.AGES?.[ageIdx]?.plan || []).find((p) => p.m === month);

  const weekKey = `${ageIdx}-${month}-${safeW}`;
  const isUploadedWeek = Boolean(uploadedWeeks[weekKey]);
  const cellKey = (slot) => `${weekKey}-${slot}`;
  const getVal = (slot, fallback) => (cellKey(slot) in edits ? edits[cellKey(slot)] : fallback);
  const setVal = (slot, val) => setEdits((p) => ({ ...p, [cellKey(slot)]: val }));

  const handleUploadWeek = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const updates = await parseWeekPlanUpload(file);
      setEdits((prev) => {
        const next = { ...prev };
        Object.entries(updates).forEach(([slot, val]) => {
          next[cellKey(slot)] = val;
        });
        return next;
      });
      setUploadedWeeks((prev) => ({ ...prev, [weekKey]: true }));
      setNotice({
        type: 'ok',
        text: `Đã nạp nội dung từ "${file.name}" vào ${ageInfo.name} · Tháng ${month} · Tuần ${safeW + 1}.`,
      });
    } catch (err) {
      setNotice({ type: 'err', text: err.message || 'Không đọc được file Excel/CSV.' });
    }
  };

  const resetWeek = () => {
    const prefix = `${ageIdx}-${month}-${safeW}-`;
    setEdits((p) => {
      const next = { ...p };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(prefix)) delete next[k];
      });
      return next;
    });
    setNotice({ type: 'ok', text: `Đã khôi phục gợi ý mặc định cho Tuần ${safeW + 1} · Tháng ${month}.` });
  };

  const weekRanges = getMonthWeekRanges(month, weeks.length || 4);
  const activeRange = weekRanges[safeW] || weekRanges[0];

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
              {THU.map((t, idx) => (
                <th
                  key={t}
                  className="p-2.5 bg-emerald-100 text-emerald-900 font-extrabold border border-emerald-200 rounded-t-lg text-center"
                >
                  <span className="block">{t}</span>
                  {activeRange?.days?.[idx] && (
                    <small className="block font-mono text-[11px] font-semibold text-emerald-700">
                      {formatShortDate(activeRange.days[idx])}
                    </small>
                  )}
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
                const editedText = cellKey(`hh-${i}`) in edits ? edits[cellKey(`hh-${i}`)] : null;
                return (
                  <td
                    key={i}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setVal(`hh-${i}`, e.currentTarget.innerText)}
                    className="p-2.5 border border-slate-200 align-top bg-white space-y-1 focus:outline-emerald-600 whitespace-pre-line"
                  >
                    {editedText !== null ? (
                      <div className="font-semibold text-slate-900">{editedText}</div>
                    ) : (
                      <>
                        <span className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${lv[1]}`}>
                          {lv[0]}
                        </span>
                        <div className="font-bold text-slate-900">{title}</div>
                        <div className="text-[11px] font-semibold text-orange-700">YCCĐ {code}</div>
                        <div className="text-[11px] text-slate-500">{getYCText(code, ageIdx).slice(0, 90)}</div>
                      </>
                    )}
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
                      <span className="text-slate-600">
                        {getVal(`g-${i}`, pickAgeValue(g, ageIdx))}
                      </span>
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

      {/* Bộ lọc 5 lớp / chọn theo lịch hoặc tháng-tuần */}
      <CurriculumFilterBar
        ageIdx={ageIdx}
        onChangeAge={setAgeIdx}
        month={month}
        onChangeMonth={setMonth}
        weekIdx={safeW}
        onChangeWeek={setWeekIdx}
        weeks={weeks}
        showClassName
        classNameValue={className}
        onChangeClassName={setClassName}
      />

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
            onClick={() =>
              downloadWeekPlanTemplate({
                ageInfo,
                ageIdx,
                month,
                weekIdx: safeW,
                wk,
                monthObj,
                getVal,
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 bg-white text-emerald-800 text-xs font-bold hover:bg-emerald-50 cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            Tải Template (.xlsx)
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload kế hoạch
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleUploadWeek}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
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
          {!isUploadedWeek && (
            <button
              type="button"
              onClick={resetWeek}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Khôi phục gợi ý
            </button>
          )}
        </div>
      </div>

      {notice && (
        <div
          className={`no-print rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-semibold ${
            notice.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {notice.text}
        </div>
      )}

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
