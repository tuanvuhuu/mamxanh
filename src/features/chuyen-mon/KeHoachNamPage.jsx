import { useState } from 'react';
import PageHeader from '../../components/layout/PageHeader';
import { MAM_XANH_CLASSES } from '../../data/classes';
import { getKHN } from '../../data/curriculumBridge';

const DOMAINS = ['Phát triển thể chất', 'Tình cảm – kỹ năng xã hội', 'Phát triển ngôn ngữ', 'Phát triển nhận thức', 'Phát triển thẩm mỹ / nghệ thuật'];

export default function KeHoachNamPage() {
  const [ageIdx, setAgeIdx] = useState(0);
  const khn = getKHN();
  const ageData = khn.AGES?.[ageIdx] || khn.AGES?.[0];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Chuyên môn · Mầm Xanh Preschool"
        title="Kế hoạch giáo dục năm học (9 tháng)"
        description="Phân phối chủ đề, sự kiện và mục tiêu 5 lĩnh vực phát triển cho đủ 5 nhóm lớp: Dew 1–2, Leaf 1–2, Cloud 1–2, River và Mountain."
      />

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
              {c.age}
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
              <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-2">
                  {DOMAINS[idx] || `Lĩnh vực ${idx + 1}`}
                </p>
                <ul className="list-disc pl-4 space-y-1 text-sm text-slate-700">
                  {items.map((it, j) => (
                    <li key={j}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bảng kế hoạch 9 tháng */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-emerald-50 text-emerald-900 border-b border-emerald-100">
                  <th className="py-3 px-4 text-left font-bold">Tháng</th>
                  <th className="py-3 px-4 text-left font-bold">Số tuần</th>
                  <th className="py-3 px-4 text-left font-bold">Chủ đề tháng</th>
                  <th className="py-3 px-4 text-left font-bold">Sự kiện nổi bật</th>
                  <th className="py-3 px-4 text-left font-bold">Mã YCCĐ trọng tâm</th>
                </tr>
              </thead>
              <tbody>
                {(ageData.plan || []).map((p) => (
                  <tr key={p.m} className="border-b border-slate-100 hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-bold text-emerald-700 whitespace-nowrap">Tháng {p.m}</td>
                    <td className="py-3 px-4 font-mono">{p.tuan} tuần</td>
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
