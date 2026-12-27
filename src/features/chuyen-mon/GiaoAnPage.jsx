import { useState } from 'react';
import { FileDown, Printer } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import CurriculumFilterBar, {
  getCurrentSchoolPeriod,
} from '../../components/common/CurriculumFilterBar';
import { MAM_XANH_CLASSES } from '../../data/classes';
import { getPastelTheme } from '../../data/pastelThemes';
import { getMonthData, pickAgeValue, getYCText } from '../../data/curriculumBridge';
import { useLang } from '../../data/i18n';

const LV = ['Thể chất', 'Tình cảm – xã hội', 'Ngôn ngữ', 'Nhận thức', 'Nghệ thuật'];
const LV_EN = ['Physical', 'Social-Emotional', 'Language', 'Cognitive', 'Arts'];
const THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
const THU_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const GOC = ['Góc phân vai', 'Góc xây dựng – lắp ghép', 'Góc nghệ thuật', 'Góc học tập – sách', 'Góc thiên nhiên – khám phá'];
const GOC_EN = ['Role-Play Corner', 'Blocks & Building', 'Art Corner', 'Books & Literacy', 'Nature & Discovery'];

export default function GiaoAnPage() {
  const { lang, t } = useLang();
  const [ageIdx, setAgeIdx] = useState(0);
  const [initialPeriod] = useState(() => getCurrentSchoolPeriod());
  const [month, setMonth] = useState(initialPeriod.month);
  const [weekIdx, setWeekIdx] = useState(initialPeriod.weekIdx);

  const ageInfo = MAM_XANH_CLASSES[ageIdx] || MAM_XANH_CLASSES[0];
  const mo = getMonthData(ageIdx, month);
  const weeks = mo.w || [];
  const safeW = weekIdx < weeks.length ? weekIdx : 0;
  const wk = weeks[safeW] || { t: '', hh: [], o: [], g: [], c: [] };
  const theme = pickAgeValue(wk.t, ageIdx);

  const downloadWord = (indices, filename) => {
    const htmlBlocks = indices.map((wi) => {
      const w = weeks[wi];
      if (!w) return '';
      const th = pickAgeValue(w.t, ageIdx);
      const days = (w.hh || []).map((h, i) => {
        const code = pickAgeValue(h[1], ageIdx);
        const title = pickAgeValue(h[2], ageIdx);
        const ycd = getYCText(code, ageIdx);
        const out = w.o?.[i] ? pickAgeValue(w.o[i], ageIdx).replace(/ ; /g, ' · ') : '';
        const ch = w.c?.[i] ? pickAgeValue(w.c[i], ageIdx) : '';
        return `<div style="border:1px solid #ccc;padding:10px;margin:10px 0">
          <h3 style="color:#15803D">${THU[i]} · [${LV[h[0]] || 'Hoạt động'}] ${title}</h3>
          <p><b>1. Mục tiêu (YCCĐ ${code}):</b> ${ycd || 'Phát triển kỹ năng phù hợp lứa tuổi.'}</p>
          <p><b>2. Chuẩn bị:</b> Học liệu trực quan chủ đề "${th}", loa nhạc, chuông tỉnh thức.</p>
          <p><b>3. Tiến trình:</b> Ổn định với chuông tỉnh thức → Trải nghiệm trực quan theo nhịp độ riêng → Củng cố &amp; kiểm đếm.</p>
          ${out ? `<p><b>4. Hoạt động ngoài trời:</b> ${out}</p>` : ''}
          ${ch ? `<p><b>5. Hoạt động chiều:</b> ${ch}</p>` : ''}
        </div>`;
      }).join('');
      return `<h2>MẦM XANH PRESCHOOL · GIÁO ÁN TUẦN ${wi + 1} – THÁNG ${month}</h2>
        <p><b>Lớp:</b> ${ageInfo.name} (${ageInfo.age}) | <b>Chủ đề:</b> ${th}</p>${days}`;
    }).join('<div style="page-break-before:always"></div>');

    const doc = `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;font-size:12pt;line-height:1.5}</style></head><body>${htmlBlocks}</body></html>`;
    const blob = new Blob(['\ufeff', doc], { type: 'application/msword;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.khnEyebrow}
        title={t.gaTitle}
        description={t.gaDesc}
        actions={
          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => downloadWord([safeW], `Giao-an-T${month}-Tuan${safeW + 1}-${ageInfo.code}.doc`)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm cursor-pointer transition"
            >
              <FileDown className="w-4 h-4" />
              {t.exportWeek}
            </button>
            <button
              type="button"
              onClick={() => downloadWord(weeks.map((_, i) => i), `Giao-an-Thang${month}-${ageInfo.code}.doc`)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm cursor-pointer transition"
            >
              <FileDown className="w-4 h-4" />
              {t.exportMonth}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm cursor-pointer transition"
            >
              <Printer className="w-4 h-4" />
              {t.printLesson}
            </button>
          </div>
        }
      />

      {/* Bộ chọn theo Lịch hoặc Tháng-Tuần */}
      <CurriculumFilterBar
        ageIdx={ageIdx}
        onChangeAge={setAgeIdx}
        month={month}
        onChangeMonth={setMonth}
        weekIdx={safeW}
        onChangeWeek={setWeekIdx}
        weeks={weeks}
      />

      {/* Chi tiết giáo án T2-T6 */}
      <div className="space-y-4">
        {(wk.hh || []).map((h, i) => {
          const code = pickAgeValue(h[1], ageIdx);
          const title = pickAgeValue(h[2], ageIdx);
          const ycd = getYCText(code, ageIdx);
          const out = wk.o?.[i] ? pickAgeValue(wk.o[i], ageIdx).replace(/ ; /g, ' · ') : '';
          const ch = wk.c?.[i] ? pickAgeValue(wk.c[i], ageIdx) : '';
          return (
            <div
              key={i}
              className={`rounded-3xl border bg-gradient-to-br p-5 sm:p-6 shadow-xs space-y-2.5 ${getPastelTheme(i).bg}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-emerald-800">
                  {lang === 'en' ? THU_EN[i] : THU[i]} · [{(lang === 'en' ? LV_EN[h[0]] : LV[h[0]]) || (lang === 'en' ? 'Activity' : 'Hoạt động')}] {title}
                </h3>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-orange-50 text-orange-700">
                  YCCĐ {code}
                </span>
              </div>
              <p className="text-sm text-slate-700">
                <b>{lang === 'en' ? '1. Objectives:' : '1. Mục tiêu:'}</b> {ycd || 'Trẻ vui vẻ, tích cực tham gia và thực hiện được yêu cầu phù hợp độ tuổi.'}
              </p>
              <p className="text-sm text-slate-700">
                <b>{lang === 'en' ? '2. Preparation:' : '2. Chuẩn bị:'}</b> Tranh ảnh/học liệu trực quan về “{theme}”, đồ dùng an toàn, loa nhạc, chuông tỉnh thức.
              </p>
              <div className="text-sm text-slate-700">
                <b>{lang === 'en' ? '3. Lesson Flow:' : '3. Tiến trình hoạt động:'}</b>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li><b>{lang === 'en' ? 'Warm-up:' : 'Ổn định & Gây hứng thú:'}</b> Nghe hồi chuông tỉnh thức, trò chuyện ngắn dẫn dắt vào “{title}”.</li>
                  <li><b>{lang === 'en' ? 'Main Activity:' : 'Trọng tâm – Trải nghiệm:'}</b> Cô làm mẫu nhẹ nhàng, khuyến khích từng bé tự thực hành theo nhịp độ riêng.</li>
                  <li><b>{lang === 'en' ? 'Wrap-up:' : 'Củng cố & Chuyển hoạt động:'}</b> Khen ngợi, cất đồ dùng đúng chỗ và kiểm đếm sĩ số.</li>
                </ul>
              </div>
              {out && <p className="text-sm text-slate-700"><b>{lang === 'en' ? '4. Outdoor:' : '4. Hoạt động ngoài trời:'}</b> {out}</p>}
              {ch && <p className="text-sm text-slate-700"><b>{lang === 'en' ? '5. Afternoon:' : '5. Hoạt động chiều:'}</b> {ch}</p>}
            </div>
          );
        })}

        <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/40 p-5 sm:p-6 shadow-xs">
          <h4 className="font-bold text-emerald-900 mb-3">
            {lang === 'en' ? 'Weekly Learning Centers' : 'Hoạt động góc trong tuần'}
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-sm text-slate-700">
            {(wk.g || []).map((g, k) => (
              <li key={k} className="rounded-2xl bg-white/95 p-3.5 border border-emerald-100 shadow-xs">
                <b className="block text-emerald-800 text-xs mb-1">{lang === 'en' ? GOC_EN[k] : GOC[k]}</b>
                {pickAgeValue(g, ageIdx)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
