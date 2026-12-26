import { useState, useEffect } from 'react';
import { Printer, CheckSquare, Users, Sparkles } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { CULTURE_INFO, ROLES_SUMMARY, ROLE_DETAILS } from '../../data/cultureData';
import { useLang } from '../../data/i18n';

const CHK_KEY = 'mx-vh-checklist-v1';
const DEFAULT_CHK = { a1: true, a2: true, a3: true, a4: true, a5: true, a6: true, b: false };

export default function VanHoaQuyTrinhPage() {
  const { lang, t } = useLang();
  const [tab, setTab] = useState('a');
  const [checks, setChecks] = useState(() => {
    try {
      return { ...DEFAULT_CHK, ...(JSON.parse(localStorage.getItem(CHK_KEY) || '{}') || {}) };
    } catch {
      return DEFAULT_CHK;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHK_KEY, JSON.stringify(checks));
    } catch {}
  }, [checks]);

  const toggle = (k) => setChecks((p) => ({ ...p, [k]: !p[k] }));

  return (
    <div>
      <PageHeader
        eyebrow="Tài liệu nội bộ · Mầm Xanh Preschool"
        title={t.vhTitle}
        description={t.vhDesc}
        actions={
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-sm cursor-pointer transition"
          >
            <Printer className="w-4 h-4" />
            {t.vhPrint}
          </button>
        }
      />

      {/* Meta info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
        {[
          [lang === 'en' ? 'School Name' : 'Tên trường', CULTURE_INFO.school],
          [lang === 'en' ? 'Location' : 'Địa điểm', CULTURE_INFO.address],
          [lang === 'en' ? 'Content Lead' : 'Người phụ trách', CULTURE_INFO.manager],
          [lang === 'en' ? 'Target Completion' : 'Ngày hoàn thiện dự kiến', CULTURE_INFO.dueDate],
        ].map(([k, v], i) => (
          <div
            key={k}
            className={`rounded-3xl border bg-gradient-to-br p-4 shadow-xs ${
              i % 2 === 0
                ? 'from-emerald-50/60 via-white to-teal-50/30 border-emerald-100'
                : 'from-orange-50/60 via-white to-amber-50/30 border-orange-100'
            }`}
          >
            <small className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">{k}</small>
            <b className="text-sm sm:text-base font-extrabold text-slate-900">{v}</b>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="no-print flex flex-wrap gap-2 mb-6">
        {[
          ['a', lang === 'en' ? 'A · School Culture' : 'A · Văn hoá nhà trường', Sparkles],
          ['b', lang === 'en' ? 'B · Role SOPs' : 'B · Quy trình từng vị trí', Users],
          ['c', lang === 'en' ? 'C · Review & Sign-off' : 'C · Kiểm tra & Ký duyệt', CheckSquare],
        ].map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold border transition cursor-pointer ${
              tab === id
                ? 'bg-emerald-700 border-emerald-700 text-white shadow-sm'
                : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-700'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* TAB A */}
      {tab === 'a' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-orange-50/70 p-6 sm:p-8 text-center shadow-xs">
            <small className="text-xs font-extrabold uppercase tracking-widest text-orange-600">
              {lang === 'en' ? 'A1 · School Slogan' : 'A1 · Khẩu hiệu'}
            </small>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-800 mt-1">
              “{lang === 'en' ? t.slogan : CULTURE_INFO.slogan}”
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/50 via-white to-teal-50/30 p-5 sm:p-6 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-2">
                {lang === 'en' ? 'A2 · Vision (5 – 10 Years)' : 'A2 · Tầm nhìn (5 – 10 năm)'}
              </p>
              <p className="text-slate-700 leading-relaxed">{CULTURE_INFO.vision}</p>
            </div>
            <div className="rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50/50 via-white to-amber-50/30 p-5 sm:p-6 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 mb-2">
                {lang === 'en' ? 'A3 · Mission' : 'A3 · Sứ mệnh'}
              </p>
              <p className="text-slate-700 leading-relaxed">{CULTURE_INFO.mission}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-100 bg-white/95 p-5 sm:p-6 shadow-xs">
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-2">
              {lang === 'en' ? 'A5 · Educational Philosophy' : 'A5 · Triết lý giáo dục'}
            </p>
            <p className="text-slate-900 font-bold text-base sm:text-lg leading-relaxed">
              {CULTURE_INFO.philosophy}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-3">A4 · Năm giá trị cốt lõi</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {CULTURE_INFO.values.map((v, i) => (
                <div
                  key={v.name}
                  className={`rounded-3xl border bg-gradient-to-br p-4 shadow-xs ${
                    i % 2 === 0
                      ? 'from-emerald-50/60 via-white to-teal-50/30 border-emerald-100'
                      : 'from-orange-50/60 via-white to-amber-50/30 border-orange-100'
                  }`}
                >
                  <b className="font-display text-lg font-extrabold text-emerald-700 block mb-1">
                    {i + 1}. {v.name}
                  </b>
                  <p className="text-sm text-slate-600 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-3">A6 · 10 quy tắc ứng xử</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {CULTURE_INFO.rules.map((r, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-2xl border border-emerald-100/80 bg-white/95 p-4 shadow-xs"
                >
                  <span className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-700 font-extrabold text-xs flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">{r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB B */}
      {tab === 'b' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-3">
              Danh sách vị trí trong trường (dự thảo)
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[520px]">
                <thead>
                  <tr className="bg-emerald-50/70 text-slate-800 border-b border-slate-200">
                    <th className="text-left py-2.5 px-3 font-bold">STT</th>
                    <th className="text-left py-2.5 px-3 font-bold">Tên vị trí</th>
                    <th className="text-left py-2.5 px-3 font-bold">Số người</th>
                    <th className="text-left py-2.5 px-3 font-bold">Phụ trách xây dựng</th>
                  </tr>
                </thead>
                <tbody>
                  {ROLES_SUMMARY.map((r) => (
                    <tr key={r.stt} className="border-b border-slate-100">
                      <td className="py-2.5 px-3 font-mono text-slate-500">{r.stt}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{r.name}</td>
                      <td className="py-2.5 px-3 font-mono">{r.count}</td>
                      <td className="py-2.5 px-3 text-slate-600">{r.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              * Số người theo phân công tháng 6/2026; mốc đón trẻ 07:45–08:00, ngoài giờ sau 17:30. Tuyển sinh và truyền thông thuộc bộ phận hành chính.
            </p>
          </div>

          {ROLE_DETAILS.map((role) => (
            <div key={role.code} className="rounded-3xl border border-emerald-100 bg-white/95 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h3 className="text-xl font-extrabold text-emerald-800">
                  {role.code} · {role.name}
                </h3>
                <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
                  Quy trình chuẩn
                </span>
              </div>
              <div className="rounded-xl bg-orange-50/70 border-l-4 border-orange-500 p-3.5 text-sm text-slate-800">
                <b>Mục tiêu:</b> {role.goal}
              </div>
              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5">
                  <b className="text-sm text-slate-900 block mb-2">Nhiệm vụ chính</b>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
                    {role.tasks.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-7 overflow-x-auto">
                  <b className="text-sm text-slate-900 block mb-2">Lịch một ngày làm việc</b>
                  <table className="w-full text-sm border-collapse min-w-[420px]">
                    <tbody>
                      {role.schedule.map(([time, work], i) => (
                        <tr key={i} className="border-b border-slate-100">
                          <td className="py-2 pr-3 font-mono font-bold text-emerald-700 whitespace-nowrap w-16 align-top">
                            {time}
                          </td>
                          <td className="py-2 text-slate-700">{work}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB C */}
      {tab === 'c' && (
        <div className="rounded-3xl border border-emerald-100 bg-white/95 p-6 shadow-xs space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            C · Kiểm tra trước khi hoàn thiện &amp; ban hành
          </p>
          <p className="text-sm text-slate-600">
            Tích vào các mục đã rà soát trong buổi họp đội ngũ (tự động lưu trên trình duyệt).
          </p>
          <div className="space-y-2">
            {[
              ['a1', 'A1 · Khẩu hiệu'],
              ['a2', 'A2 · Tầm nhìn'],
              ['a3', 'A3 · Sứ mệnh'],
              ['a4', 'A4 · Giá trị cốt lõi (5 giá trị kèm hành vi)'],
              ['a5', 'A5 · Triết lý giáo dục'],
              ['a6', 'A6 · Quy tắc ứng xử (10 điều)'],
              ['b', 'B · Chốt số người, phân công và lịch làm việc thực tế từng vị trí'],
            ].map(([k, label]) => (
              <label
                key={k}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer font-semibold text-sm text-slate-800"
              >
                <input
                  type="checkbox"
                  checked={!!checks[k]}
                  onChange={() => toggle(k)}
                  className="w-4 h-4 accent-emerald-700"
                />
                {label}
              </label>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            <div className="rounded-xl border border-dashed border-slate-300 p-5 pb-16 text-center">
              <b className="block text-sm">Người lập</b>
              <small className="text-xs text-slate-500">(ký, ghi rõ họ tên)</small>
            </div>
            <div className="rounded-xl border border-dashed border-slate-300 p-5 pb-16 text-center">
              <b className="block text-sm">Ban lãnh đạo duyệt</b>
              <small className="text-xs text-slate-500">(ký, ghi rõ họ tên)</small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
