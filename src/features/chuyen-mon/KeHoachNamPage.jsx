import { useEffect, useRef, useState } from 'react';
import { FileDown, RotateCcw, Upload } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { MAM_XANH_CLASSES } from '../../data/classes';
import { getKHN } from '../../data/curriculumBridge';
import { useLang } from '../../data/i18n';
import { downloadYearPlanTemplate, parseYearPlanUpload } from '../../utils/planTemplate';

const DOMAINS = ['Phát triển thể chất', 'Tình cảm – kỹ năng xã hội', 'Phát triển ngôn ngữ', 'Phát triển nhận thức', 'Phát triển thẩm mỹ / nghệ thuật'];
const DOMAINS_EN = ['Physical Development', 'Social-Emotional Skills', 'Language Development', 'Cognitive Development', 'Aesthetic & Arts'];
const OVERRIDE_KEY = 'mx-khnam-overrides-v1';

export default function KeHoachNamPage() {
  const { lang, t } = useLang();
  const [ageIdx, setAgeIdx] = useState(0);
  const [notice, setNotice] = useState(null);
  const fileRef = useRef(null);
  const [overrides, setOverrides] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(OVERRIDE_KEY) || '{}') || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(OVERRIDE_KEY, JSON.stringify(overrides));
    } catch {}
  }, [overrides]);

  const khn = getKHN();
  const ageInfo = MAM_XANH_CLASSES[ageIdx] || MAM_XANH_CLASSES[0];
  const rawAgeData = khn.AGES?.[ageIdx] || khn.AGES?.[0];
  const ageOverrides = overrides[ageIdx] || {};
  const hasOverrides = Object.keys(ageOverrides).length > 0;
  const ageData = rawAgeData
    ? {
        ...rawAgeData,
        plan: (rawAgeData.plan || []).map((p) =>
          ageOverrides[p.m] ? { ...p, ...ageOverrides[p.m] } : p
        ),
      }
    : null;

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const parsed = await parseYearPlanUpload(file);
      setOverrides((prev) => ({
        ...prev,
        [ageIdx]: { ...(prev[ageIdx] || {}), ...parsed },
      }));
      setNotice({
        type: 'ok',
        text: `Đã cập nhật ${Object.keys(parsed).length} tháng từ file "${file.name}" cho ${ageInfo.name}.`,
      });
    } catch (err) {
      setNotice({ type: 'err', text: err.message || 'Không đọc được file.' });
    }
  };

  const resetAgePlan = () => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[ageIdx];
      return next;
    });
    setNotice({ type: 'ok', text: `Đã khôi phục kế hoạch năm mặc định cho ${ageInfo.name}.` });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.khnEyebrow}
        title={t.khnTitle}
        description={t.khnDesc}
        actions={
          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => ageData && downloadYearPlanTemplate(ageInfo, ageData)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              {t.downloadTpl}
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              {t.uploadPlan}
            </button>
            {hasOverrides && (
              <button
                type="button"
                onClick={resetAgePlan}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-xs sm:text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                {t.restoreDefault}
              </button>
            )}
            <input
              ref={fileRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleUpload}
              className="hidden"
            />
          </div>
        }
      />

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

      {/* Chọn 5 nhóm lớp */}
      <div className="flex flex-wrap gap-2">
        {MAM_XANH_CLASSES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setAgeIdx(c.id)}
            className={`px-4 py-2 rounded-xl border text-center transition cursor-pointer ${
              ageIdx === c.id
                ? 'bg-emerald-700 border-emerald-700 text-white shadow-sm'
                : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500'
            }`}
          >
            <b className="block text-sm font-bold">{c.short}</b>
            <small className={`block text-xs ${ageIdx === c.id ? 'text-emerald-100' : 'text-slate-500'}`}>
              {lang === 'en' ? c.ageEn : c.age}
            </small>
          </button>
        ))}
      </div>

      {ageData && (
        <>
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 text-sm text-slate-700">
            <b>{ageData.ten}:</b> {ageData.note}
          </div>

          {/* Mục tiêu 5 lĩnh vực */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(ageData.mt || []).map((items, idx) => (
              <div
                key={idx}
                className={`rounded-3xl border bg-gradient-to-br p-5 shadow-xs ${
                  idx % 2 === 0
                    ? 'from-emerald-50/70 via-white to-teal-50/30 border-emerald-100'
                    : 'from-orange-50/70 via-white to-amber-50/30 border-orange-100'
                }`}
              >
                <p className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/90 border border-slate-200/70 text-emerald-800 mb-3">
                  {(lang === 'en' ? DOMAINS_EN[idx] : DOMAINS[idx]) || `Domain ${idx + 1}`}
                </p>
                <ul className="list-disc pl-4 space-y-1.5 text-sm text-slate-600">
                  {(Array.isArray(items) ? items : [items].filter(Boolean)).map((it, j) => (
                    <li key={j}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bảng kế hoạch 9 tháng */}
          <div className="rounded-3xl border border-emerald-100 bg-white shadow-xs overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-emerald-50 text-emerald-900 border-b border-emerald-100">
                  <th className="py-3 px-4 text-left font-bold">{lang === 'en' ? 'Month' : 'Tháng'}</th>
                  <th className="py-3 px-4 text-left font-bold">{lang === 'en' ? 'Weeks' : 'Số tuần'}</th>
                  <th className="py-3 px-4 text-left font-bold">{lang === 'en' ? 'Monthly Theme' : 'Chủ đề tháng'}</th>
                  <th className="py-3 px-4 text-left font-bold">{lang === 'en' ? 'Key Events' : 'Sự kiện nổi bật'}</th>
                  <th className="py-3 px-4 text-left font-bold">{lang === 'en' ? 'Target Codes' : 'Mã YCCĐ trọng tâm'}</th>
                </tr>
              </thead>
              <tbody>
                {(ageData.plan || []).map((p) => (
                  <tr key={p.m} className="border-b border-slate-100 hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-bold text-emerald-700 whitespace-nowrap">
                      {lang === 'en' ? `Month ${p.m}` : `Tháng ${p.m}`}
                    </td>
                    <td className="py-3 px-4 font-mono">
                      {p.tuan} {lang === 'en' ? 'weeks' : 'tuần'}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900">{p.cd}</td>
                    <td className="py-3 px-4 text-slate-600">{p.sk || '—'}</td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {(p.yc || []).flat().map((code) => (
                          <span
                            key={code}
                            className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700"
                          >
                            {code}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
