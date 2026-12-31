import { useRef, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FileDown, Maximize2, Printer, Sparkles, Upload, X, ZoomIn, ZoomOut } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import CurriculumFilterBar, {
  formatShortDate,
  getCurrentSchoolPeriod,
  getMonthWeekRanges,
} from '../../components/common/CurriculumFilterBar';
import { MAM_XANH_CLASSES } from '../../data/classes';
import { getKHN, getMonthData, pickAgeValue, getYCText } from '../../data/curriculumBridge';
import { useLang } from '../../data/i18n';
import {
  download1SchoolTKBMN,
  downloadAllClasses1SchoolTKBMN,
  downloadAllClassesWeekPlan,
  downloadWeekPlanTemplate,
  parseWeekPlanUpload,
} from '../../utils/planTemplate';

const LV = [
  ['Thể chất', 'bg-emerald-50 text-emerald-800 border-emerald-200'],
  ['Tình cảm – xã hội', 'bg-orange-50 text-orange-800 border-orange-200'],
  ['Ngôn ngữ', 'bg-amber-50 text-amber-800 border-amber-200'],
  ['Nhận thức', 'bg-teal-50 text-teal-800 border-teal-200'],
  ['Nghệ thuật', 'bg-rose-50 text-rose-800 border-rose-200'],
];
const GOC = ['Góc phân vai', 'Góc xây dựng – lắp ghép', 'Góc nghệ thuật', 'Góc học tập – sách', 'Góc thiên nhiên – khám phá'];
const GOC_EN = ['Role-Play Corner', 'Blocks & Building', 'Art Corner', 'Books & Literacy', 'Nature & Discovery'];
const THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
const THU_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const EDIT_KEY = 'mx-khtuan-edits-v1';

export default function KeHoachTuanPage() {
  const { lang, t } = useLang();
  const [params] = useSearchParams();
  const initAge = Number(params.get('age'));
  const [ageIdx, setAgeIdx] = useState(initAge >= 0 && initAge <= 4 ? initAge : 0);
  const [initialPeriod] = useState(() => getCurrentSchoolPeriod());
  const [month, setMonth] = useState(initialPeriod.month);
  const [weekIdx, setWeekIdx] = useState(initialPeriod.weekIdx);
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

  const khn = getKHN();
  const ageInfo = MAM_XANH_CLASSES[ageIdx] || MAM_XANH_CLASSES[0];
  const monthObj = getMonthData(ageIdx, month);
  const weeks = monthObj.w || [];
  const safeW = weekIdx < weeks.length ? weekIdx : 0;
  const wk = weeks[safeW] || { t: '', dt: [], hh: [], o: [], g: [], c: [] };
  const yearPlan = (khn.AGES?.[ageIdx]?.plan || []).find((p) => p.m === month);

  const weekKey = `${ageIdx}-${month}-${safeW}`;
  const hasWeekEdits = Object.keys(edits).some((k) => k.startsWith(`${weekKey}-`));
  const hasWeekData =
    hasWeekEdits ||
    (wk.hh && wk.hh.length > 0) ||
    (wk.dt && wk.dt.length > 0) ||
    (wk.o && wk.o.length > 0) ||
    (wk.c && wk.c.length > 0);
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
      setNotice({
        type: 'ok',
        text: `Đã nạp nội dung từ "${file.name}" vào ${ageInfo.name} · Tháng ${month} · Tuần ${safeW + 1}.`,
      });
    } catch (err) {
      setNotice({ type: 'err', text: err.message || 'Không đọc được file Excel/CSV.' });
    }
  };

  const applySuggestion = () => {
    const label = pickAgeValue(wk.t, ageIdx) || `Chủ đề tháng ${month}`;
    setEdits((prev) => ({
      ...prev,
      [cellKey('dt')]: `Đón trẻ, điểm danh, trò chuyện nhẹ nhàng về chủ đề "${label}".`,
      [cellKey('td')]: 'Hít thở nhẹ nhàng · Vươn tay · Cúi gập người · Bật nhảy tại chỗ',
      [cellKey('hh-0')]: `Vận động: Trò chơi vận động theo chủ đề "${label}"`,
      [cellKey('hh-1')]: `Nhận thức: Khám phá đồ vật / hiện tượng gần gũi (${label})`,
      [cellKey('hh-2')]: `Ngôn ngữ: Nghe kể chuyện / đọc thơ chủ đề "${label}"`,
      [cellKey('hh-3')]: `Tình cảm – kỹ năng: Thực hành thói quen nề nếp lớp ${ageInfo.short}`,
      [cellKey('hh-4')]: `Nghệ thuật: Vẽ / nặn / hát múa theo chủ đề "${label}"`,
    }));
    setNotice({
      type: 'ok',
      text: `Đã tạo gợi ý khung tuần mẫu cho ${ageInfo.name} · Tháng ${month} · Tuần ${safeW + 1}.`,
    });
  };

  const weekRanges = getMonthWeekRanges(month, weeks.length || 4);
  const activeRange = weekRanges[safeW] || weekRanges[0];

  const renderTable = () => (
    <div
      style={{ fontSize: `${zoom}%` }}
      className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-4 sm:p-6 shadow-sm space-y-4"
    >
      <img
        src="/logo/logo.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 m-auto w-64 h-64 object-contain opacity-[0.045]"
      />
      {/* Header bảng */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <img src="/logo/logo.png" alt="Logo" className="w-14 h-14 object-contain rounded-xl border border-emerald-100 p-1" />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
              {lang === 'en' ? 'Weekly Education Plan' : 'Kế hoạch giáo dục tuần'} · {t.monthLabel} {month} · {className || ageInfo.name} ({lang === 'en' ? ageInfo.ageEn : ageInfo.age})
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-900">
              {lang === 'en' ? 'Theme' : 'Chủ đề'}: {yearPlan?.cd || '—'} · {pickAgeValue(wk.t, ageIdx)}
            </h2>
            <span className="inline-block mt-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-700 text-white">
              Mầm Xanh Preschool · Lạc Đạo – Hưng Yên
            </span>
          </div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-orange-300 to-orange-400 text-white px-4 py-2 text-center shadow-xs">
          <small className="block text-[10px] font-extrabold uppercase">{t.weekLabel}</small>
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
              {(lang === 'en' ? THU_EN : THU).map((dayLabel, idx) => (
                <th
                  key={dayLabel}
                  className="p-2.5 bg-emerald-100 text-emerald-900 font-extrabold border border-emerald-200 rounded-t-lg text-center"
                >
                  <span className="block">{dayLabel}</span>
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
                {lang === 'en' ? 'Arrival & Circle Time' : 'Đón trẻ, trò chuyện'}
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
                {lang === 'en' ? 'Morning Exercise' : 'Thể dục sáng'}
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
                {lang === 'en' ? 'Learning Activities' : 'Hoạt động học'}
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
                {lang === 'en' ? 'Outdoor Activities' : 'Hoạt động ngoài trời'}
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
                {lang === 'en' ? 'Learning Centers' : 'Hoạt động góc'}
              </th>
              <td colSpan={5} className="p-2.5 border border-slate-200 bg-white">
                <div className="grid grid-cols-5 gap-2">
                  {(wk.g || []).map((g, i) => (
                    <div key={i} className="text-xs">
                      <b className="block text-emerald-800">{lang === 'en' ? GOC_EN[i] : GOC[i]}</b>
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
                {lang === 'en' ? 'Afternoon Activities' : 'Hoạt động chiều'}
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
        eyebrow={t.khnEyebrow}
        title={t.khtTitle}
        description={t.khtDesc}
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
          <span className="text-xs font-bold text-slate-500 mr-1">{t.zoom}</span>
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
            {t.downloadTpl}
          </button>
          <button
            type="button"
            onClick={() => downloadAllClassesWeekPlan(MAM_XANH_CLASSES, getMonthData, month, safeW, edits)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold hover:bg-teal-800 cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Export 5 Classes (.xlsx)' : 'Export 5 lớp (.xlsx)'}
          </button>
          <button
            type="button"
            onClick={() => download1SchoolTKBMN({ ageInfo, ageIdx, wk, getVal })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-700 text-white text-xs font-bold hover:bg-sky-800 cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Export 1S (1 Class)' : 'Export 1S (1 lớp)'}
          </button>
          <button
            type="button"
            onClick={() => downloadAllClasses1SchoolTKBMN(MAM_XANH_CLASSES, getMonthData, month, safeW, edits)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-700 text-white text-xs font-bold hover:bg-indigo-800 cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Export 1S (All 5 Classes)' : 'Export 1S (5 lớp)'}
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            {t.uploadPlan}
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
            {t.fullscreen}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            {t.printPdf}
          </button>
          {!hasWeekData && (
            <button
              type="button"
              onClick={applySuggestion}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-orange-200 bg-orange-50 text-orange-700 text-xs font-bold hover:bg-orange-100 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t.suggestBtn}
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
