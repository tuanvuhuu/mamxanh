import { useState } from 'react';
import { FileDown, Printer } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { MAM_XANH_CLASSES, SCHOOL_MONTHS } from '../../data/classes';
import { getMonthData, pickAgeValue, getYCText } from '../../data/curriculumBridge';

const LV = ['Thể chất', 'Tình cảm – xã hội', 'Ngôn ngữ', 'Nhận thức', 'Nghệ thuật'];
const THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
const GOC = ['Góc phân vai', 'Góc xây dựng – lắp ghép', 'Góc nghệ thuật', 'Góc học tập – sách', 'Góc thiên nhiên – khám phá'];

export default function GiaoAnPage() {
  const [ageIdx, setAgeIdx] = useState(0);
  const [month, setMonth] = useState(9);
  const [weekIdx, setWeekIdx] = useState(0);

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
        eyebrow="Chuyên môn · Mầm Xanh Preschool"
        title="Giáo án chi tiết Thứ 2 – Thứ 6"
        description="Xem trực tiếp và tải file Word (.doc) cho đủ 5 nhóm lớp: Dew 1–2, Leaf 1–2, Cloud 1–2, River và Mountain."
        actions={
          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => downloadWord([safeW], `Giao-an-T${month}-Tuan${safeW + 1}-${ageInfo.code}.doc`)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              Tải Word tuần này
            </button>
            <button
              type="button"
              onClick={() => downloadWord(weeks.map((_, i) => i), `Giao-an-Thang${month}-${ageInfo.code}.doc`)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              Tải Word cả tháng
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-sm cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              In giáo án
            </button>
          </div>
        }
      />

      {/* Bộ chọn */}
      <div className="no-print rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap gap-2">
          {MAM_XANH_CLASSES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setAgeIdx(c.id);
                setWeekIdx(0);
              }}
              className={`px-3.5 py-2 rounded-xl border text-center cursor-pointer ${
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
        <div className="flex flex-wrap gap-2">
          {SCHOOL_MONTHS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMonth(m);
                setWeekIdx(0);
              }}
              className={`px-3 py-1 rounded-full border text-xs font-bold cursor-pointer ${
                month === m ? 'bg-emerald-700 border-emerald-700 text-white' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              Tháng {m}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {weeks.map((w, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setWeekIdx(i)}
              className={`px-3 py-1.5 rounded-xl border text-left cursor-pointer ${
                safeW === i ? 'bg-emerald-700 border-emerald-700 text-white' : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              <b className="text-xs block">Tuần {i + 1}</b>
              <small className={`text-[11px] ${safeW === i ? 'text-emerald-100' : 'text-slate-500'}`}>
                {pickAgeValue(w.t, ageIdx)}
              </small>
            </button>
          ))}
        </div>
      </div>

      {/* Chi tiết giáo án T2-T6 */}
      <div className="space-y-4">
        {(wk.hh || []).map((h, i) => {
          const code = pickAgeValue(h[1], ageIdx);
          const title = pickAgeValue(h[2], ageIdx);
          const ycd = getYCText(code, ageIdx);
          const out = wk.o?.[i] ? pickAgeValue(wk.o[i], ageIdx).replace(/ ; /g, ' · ') : '';
          const ch = wk.c?.[i] ? pickAgeValue(wk.c[i], ageIdx) : '';
          return (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-emerald-800">
                  {THU[i]} · [{LV[h[0]] || 'Hoạt động'}] {title}
                </h3>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-orange-50 text-orange-700">
                  YCCĐ {code}
                </span>
              </div>
              <p className="text-sm text-slate-700">
                <b>1. Mục tiêu:</b> {ycd || 'Trẻ vui vẻ, tích cực tham gia và thực hiện được yêu cầu phù hợp độ tuổi.'}
              </p>
              <p className="text-sm text-slate-700">
                <b>2. Chuẩn bị:</b> Tranh ảnh/học liệu trực quan về “{theme}”, đồ dùng an toàn, loa nhạc, chuông tỉnh thức.
              </p>
              <div className="text-sm text-slate-700">
                <b>3. Tiến trình hoạt động:</b>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li><b>Ổn định &amp; Gây hứng thú:</b> Nghe hồi chuông tỉnh thức, trò chuyện ngắn dẫn dắt vào “{title}”.</li>
                  <li><b>Trọng tâm – Trải nghiệm:</b> Cô làm mẫu nhẹ nhàng, khuyến khích từng bé tự thực hành theo nhịp độ riêng.</li>
                  <li><b>Củng cố &amp; Chuyển hoạt động:</b> Khen ngợi, cất đồ dùng đúng chỗ và kiểm đếm sĩ số.</li>
                </ul>
              </div>
              {out && <p className="text-sm text-slate-700"><b>4. Hoạt động ngoài trời:</b> {out}</p>}
              {ch && <p className="text-sm text-slate-700"><b>5. Hoạt động chiều:</b> {ch}</p>}
            </div>
          );
        })}

        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
          <h4 className="font-bold text-emerald-900 mb-2">Hoạt động góc trong tuần</h4>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 text-sm text-slate-700">
            {(wk.g || []).map((g, k) => (
              <li key={k} className="rounded-xl bg-white p-3 border border-emerald-100">
                <b className="block text-emerald-800 text-xs mb-1">{GOC[k]}</b>
                {pickAgeValue(g, ageIdx)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
