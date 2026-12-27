import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  HeartHandshake,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { getPastelTheme } from '../../data/pastelThemes';
import { useLang } from '../../data/i18n';
import {
  CORE_VALUES_5,
  DAILY_CHECKLIST_ITEMS,
  DAILY_WORKFLOW_5,
  KPI_2027_META,
  KPI_BONUS_SCALE,
  KPI_COMMON_ITEMS,
  KPI_MAIN_TEACHER,
  KPI_OPERATION_20,
  KPI_SUB_TEACHER,
  MONTHLY_KPI_PROCESS,
  ROADMAP_2027,
  TEACHERS_17_LIST,
  TEN_MANDATORY_RULES,
  TEN_MANDATORY_RULES_EN,
  calcKpiRankAndBonus,
} from '../../data/kpi2027Data';

const SCORES_KEY = 'mx-kpi2027-teacher-scores-v1';
const CHK_KEY = 'mx-kpi2027-daily-chk-v1';
const SELF_KEY = 'mx-kpi2027-self-eval-v1';

const fmtVND = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ';

export default function Kpi2027Page() {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const [tab, setTab] = useState('rubric');
  const [rubricRole, setRubricRole] = useState('main');
  const [roleFilter, setRoleFilter] = useState('all');
  const [search, setSearch] = useState('');

  const [teacherScores, setTeacherScores] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SCORES_KEY) || '{}') || {};
    } catch {
      return {};
    }
  });

  const [dailyChecks, setDailyChecks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CHK_KEY) || '{}') || {};
    } catch {
      return {};
    }
  });

  const [selfRole, setSelfRole] = useState('main');
  const [selfScores, setSelfScores] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SELF_KEY) || '{}') || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SCORES_KEY, JSON.stringify(teacherScores));
    } catch {}
  }, [teacherScores]);

  useEffect(() => {
    try {
      localStorage.setItem(CHK_KEY, JSON.stringify(dailyChecks));
    } catch {}
  }, [dailyChecks]);

  useEffect(() => {
    try {
      localStorage.setItem(SELF_KEY, JSON.stringify(selfScores));
    } catch {}
  }, [selfScores]);

  const filteredTeachers = useMemo(() => {
    return TEACHERS_17_LIST.filter((t) => {
      if (roleFilter === 'main' && !t.isMain) return false;
      if (roleFilter === 'sub' && t.isMain) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.cls.toLowerCase().includes(q) ||
          t.code.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [roleFilter, search]);

  const summaryStats = useMemo(() => {
    let totalBonus = 0;
    let excellentCount = 0;
    TEACHERS_17_LIST.forEach((t) => {
      const sc = teacherScores[t.code];
      const { bonus, isExcellent } = calcKpiRankAndBonus(sc, t.isMain, isEn);
      totalBonus += bonus;
      if (isExcellent) excellentCount += 1;
    });
    return { totalBonus, excellentCount };
  }, [teacherScores, isEn]);

  const selfItems = selfRole === 'main' ? KPI_MAIN_TEACHER : KPI_SUB_TEACHER;
  const selfTotal = useMemo(() => {
    return selfItems.reduce((sum, item) => {
      const key = `${selfRole}-${item.code}`;
      const val = key in selfScores ? Number(selfScores[key]) : item.points;
      return sum + Math.max(0, Math.min(item.points, Number.isNaN(val) ? 0 : val));
    }, 0);
  }, [selfItems, selfRole, selfScores]);
  const selfResult = calcKpiRankAndBonus(selfTotal, selfRole === 'main', isEn);

  const summaryCards = isEn
    ? [
        { k: 'Scope', v: '08 classes · 17 Teachers', sub: '08 Lead (02 Co-Managers) · 09 Assistants' },
        { k: 'Total Score', v: '100 pts / month', sub: 'Attendance 10 · Punctuality 10 · Culture 5 · Ops 20 · Role 55' },
        { k: 'Excellent Bonus (95–100)', v: '1,500,000 đ / 1,000,000 đ', sub: 'Lead/Manager: 1.5M · Assistant: 1.0M' },
        { k: 'Rollout & Timeclock', v: 'From Jan 2027', sub: 'Jan 2027 trial · Feb–Mar 2027 official' },
      ]
    : [
        { k: 'Phạm vi áp dụng', v: '08 lớp · 17 Giáo viên', sub: '08 GV chính (02 kiêm QL) · 09 GV phụ' },
        { k: 'Tổng điểm chuẩn', v: '100 điểm / tháng', sub: 'Chuyên cần 10 · Đúng giờ 10 · VH 5 · VHành 20 · NV 55' },
        { k: 'Thưởng Xuất sắc (95–100đ)', v: '1.500.000 đ / 1.000.000 đ', sub: 'GV chính/QL: 1,5tr · GV phụ: 1,0tr' },
        { k: 'Chấm công & Áp dụng', v: 'Từ tháng 01/2027', sub: 'Tháng 01 thử nghiệm · 02–03/2027 chính thức' },
      ];

  const tabsList = isEn
    ? [
        { id: 'rubric', label: '1. KPI Rubric & Bonus (100 pts)', Icon: Award },
        { id: 'teachers', label: '2. 17-Teacher Roster (App. 2)', Icon: Users },
        { id: 'checklist', label: '3. Self-Eval & Daily Checklist', Icon: ClipboardCheck },
        { id: 'rules', label: '4. Rules, Daily Flow & Roadmap', Icon: BookOpenCheck },
      ]
    : [
        { id: 'rubric', label: '1. Bảng KPI & Mức thưởng (100đ)', Icon: Award },
        { id: 'teachers', label: '2. Danh sách 17 Giáo viên (Phụ lục 2)', Icon: Users },
        { id: 'checklist', label: '3. Phiếu tự chấm & Checklist ngày', Icon: ClipboardCheck },
        { id: 'rules', label: '4. Nội quy, Lịch ngày & Lộ trình (Đ1–Đ17)', Icon: BookOpenCheck },
      ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${isEn ? 'NO.' : 'SỐ'} ${KPI_2027_META.code} · MẦM XANH PRESCHOOL`}
        title={isEn ? 'Teacher Rules & KPI Regulation 2027' : 'Nội quy & Quy chế KPI Giáo viên 2027'}
        subtitle={`${isEn ? KPI_2027_META.scopeEn : KPI_2027_META.scope} · ${isEn ? 'Confirmed:' : 'Xác nhận:'} ${KPI_2027_META.confirmedDate} (${KPI_2027_META.signer})`}
        actions={
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            {isEn ? 'Print / PDF' : 'In / Xuất PDF'}
          </button>
        }
      />

      {/* 4 Key Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {summaryCards.map((c, idx) => {
          const theme = getPastelTheme(idx);
          return (
            <div key={c.k} className={`mx-soft-enter mx-stagger-${idx + 1} mx-soft-card rounded-3xl border p-4 shadow-xs ${theme.card} ${theme.border}`}>
              <small className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                {c.k}
              </small>
              <b className="block font-display text-base sm:text-lg font-extrabold text-slate-900 mt-1">
                {c.v}
              </b>
              <span className="block text-[11px] text-slate-600 mt-1">{c.sub}</span>
            </div>
          );
        })}
      </div>

      {/* Navigation Tabs */}
      <div className="no-print flex flex-wrap gap-2">
        {tabsList.map((item) => {
          const Icon = item.Icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-bold transition cursor-pointer ${
                active
                  ? 'bg-emerald-700 border-emerald-700 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50/60'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: RUBRIC & BONUS */}
      {tab === 'rubric' && (
        <div key="rubric" className="mx-soft-enter space-y-6">
          <div className="rounded-3xl border border-emerald-100 bg-white/95 p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-extrabold text-slate-900">
                  {isEn ? 'Article 11. KPI Scale & Performance Bonus' : 'Điều 11. Thang điểm KPI & Mức thưởng hiệu suất'}
                </h2>
                <p className="text-xs text-slate-500">
                  {isEn
                    ? 'Criterion Score = MAX(0; Max Score − Verified Deductions). No double deductions for a single action.'
                    : 'Điểm tiêu chí = MAX(0; điểm tối đa − điểm trừ đã xác minh). Không trừ một hành vi hai lần.'}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold text-orange-800">
                {isEn ? 'Up to 21,000,000 đ/month (17 Excellent)' : 'Tối đa 21.000.000 đ/tháng (17 cô Xuất sắc)'}
              </span>
            </div>

            <div className="table-wrap overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-emerald-700 text-white">
                    <th className="py-2.5 px-3 text-left rounded-tl-xl">{isEn ? 'KPI Score' : 'Điểm KPI'}</th>
                    <th className="py-2.5 px-3 text-left">{isEn ? 'Rating' : 'Xếp loại'}</th>
                    <th className="py-2.5 px-3 text-right">{isEn ? 'Lead / Co-Manager (đ/mo)' : 'GV chính / quản lý (đ/tháng)'}</th>
                    <th className="py-2.5 px-3 text-right rounded-tr-xl">{isEn ? 'Assistant (đ/mo)' : 'GV phụ (đ/tháng)'}</th>
                  </tr>
                </thead>
                <tbody>
                  {KPI_BONUS_SCALE.map((row) => (
                    <tr key={row.range} className="border-b border-slate-100 hover:bg-slate-50/70">
                      <td className="py-2.5 px-3 font-mono font-bold text-slate-800">{isEn ? row.rangeEn : row.range}</td>
                      <td className="py-2.5 px-3">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full border text-xs font-extrabold ${row.color}`}>
                          {isEn ? row.labelEn : row.label}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-extrabold text-emerald-800">
                        {row.mainBonus.toLocaleString('vi-VN')}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-extrabold text-orange-700">
                        {row.subBonus.toLocaleString('vi-VN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-3xl border border-emerald-100 bg-white/95 p-5 shadow-xs space-y-3">
              <h3 className="font-display text-base font-extrabold text-emerald-900">
                {isEn
                  ? 'Article 12. Shared KPI for All 17 Teachers (25 Base + 20 Ops = 45 pts)'
                  : 'Điều 12. KPI chung cho cả 17 giáo viên (25 điểm nền + 20đ vận hành = 45đ)'}
              </h3>
              <div className="space-y-2.5">
                {KPI_COMMON_ITEMS.map((item) => (
                  <div key={item.code} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                    <div className="flex items-center justify-between">
                      <b className="text-xs font-extrabold text-slate-900">
                        {item.code} – {isEn ? item.nameEn : item.name}
                      </b>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono text-xs font-bold">
                        {item.points} {isEn ? 'pts' : 'điểm'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{isEn ? item.ruleEn : item.rule}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-orange-100 bg-white/95 p-5 shadow-xs space-y-3">
              <h3 className="font-display text-base font-extrabold text-orange-900">
                {isEn
                  ? 'Article 12 (cont.). Four Operations Criteria (20 pts · 5 pts each)'
                  : 'Điều 12 (tiếp). Bốn tiêu chí vận hành (20 điểm · 5đ/tiêu chí)'}
              </h3>
              <div className="space-y-2.5">
                {KPI_OPERATION_20.map((item) => (
                  <div key={item.code} className="rounded-2xl border border-orange-100/80 bg-orange-50/40 p-3">
                    <div className="flex items-center justify-between">
                      <b className="text-xs font-extrabold text-slate-900">
                        {item.code} – {isEn ? item.nameEn : item.name}
                      </b>
                      <span className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 font-mono text-xs font-bold">
                        {item.points} {isEn ? 'pts' : 'điểm'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{isEn ? item.ruleEn : item.rule}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-100 bg-white/95 p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-extrabold text-slate-900">
                  {rubricRole === 'main'
                    ? isEn
                      ? 'Article 13. Lead Teacher KPI Table (08 Teachers, incl. 02 Co-Managers)'
                      : 'Điều 13. Bảng KPI Giáo viên chính (08 cô, gồm 02 kiêm quản lý)'
                    : isEn
                    ? 'Article 14. Assistant Teacher KPI Table (09 Teachers)'
                    : 'Điều 14. Bảng KPI Giáo viên phụ (09 cô)'}
                </h3>
                <p className="text-xs text-slate-500">
                  {rubricRole === 'main'
                    ? isEn
                      ? 'Goal: Safe classroom, strong planning, individual child progress, and parent partnership.'
                      : 'Mục tiêu: Lớp an toàn, kế hoạch tốt, từng trẻ tiến bộ và ba mẹ được đồng hành.'
                    : isEn
                    ? 'Goal: Attentive, safe direct child care; clean, structured classroom and smooth teamwork.'
                    : 'Mục tiêu: Trẻ được chăm sóc trực tiếp chu đáo, an toàn; lớp sạch, nề nếp và phối hợp nhịp nhàng.'}
                </p>
              </div>
              <div className="flex rounded-2xl border border-slate-200 p-1 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setRubricRole('main')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    rubricRole === 'main' ? 'bg-emerald-700 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {isEn ? 'Lead (08)' : 'GV Chính (08 cô)'}
                </button>
                <button
                  type="button"
                  onClick={() => setRubricRole('sub')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    rubricRole === 'sub' ? 'bg-orange-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {isEn ? 'Assistant (09)' : 'GV Phụ (09 cô)'}
                </button>
              </div>
            </div>

            <div className="table-wrap overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-emerald-700 text-white">
                    <th className="py-2.5 px-3 text-left w-20 rounded-tl-xl">{isEn ? 'Code' : 'Mã'}</th>
                    <th className="py-2.5 px-3 text-left w-56">{isEn ? 'Criterion' : 'Tiêu chí'}</th>
                    <th className="py-2.5 px-3 text-center w-20">{isEn ? 'Pts' : 'Điểm'}</th>
                    <th className="py-2.5 px-3 text-left rounded-tr-xl">{isEn ? 'Standard & Scoring' : 'Chuẩn và cách chấm'}</th>
                  </tr>
                </thead>
                <tbody>
                  {(rubricRole === 'main' ? KPI_MAIN_TEACHER : KPI_SUB_TEACHER).map((row) => (
                    <tr key={row.code} className="border-b border-slate-100 hover:bg-emerald-50/30">
                      <td className="py-2.5 px-3 font-mono font-extrabold text-emerald-800">{row.code}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{isEn ? row.nameEn : row.name}</td>
                      <td className="py-2.5 px-3 text-center font-mono font-extrabold text-orange-700">
                        {row.points}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">{isEn ? row.descEn : row.desc}</td>
                    </tr>
                  ))}
                  <tr className="bg-emerald-50 font-extrabold text-emerald-900">
                    <td className="py-2.5 px-3" colSpan={2}>
                      {isEn ? 'TOTAL SCORE' : 'TỔNG ĐIỂM'}
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono">100</td>
                    <td className="py-2.5 px-3 text-xs font-semibold text-emerald-700">
                      {isEn
                        ? 'Evidence: safety/hygiene checklists, shift logs, lesson plans, observations, 1School, ops audits.'
                        : 'Minh chứng: checklist an toàn/vệ sinh, lịch ca, giáo án, dự giờ, 1School, phiếu kiểm tra vận hành.'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 17 TEACHERS TRACKER */}
      {tab === 'teachers' && (
        <div key="teachers" className="mx-soft-enter rounded-3xl border border-emerald-100 bg-white/95 p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900">
                {isEn ? 'Appendix 2. 17-Teacher Tracking Roster (08 Classes)' : 'Phụ lục 2. Danh sách theo dõi 17 giáo viên (08 lớp)'}
              </h2>
              <p className="text-xs text-slate-500">
                {isEn
                  ? 'Dew 1 has 02 assistants; all other classes have 01 assistant. Enter KPI score to auto-calculate Rating & Bonus (saved locally).'
                  : 'Dew 1 có 02 cô phụ; các lớp còn lại có 01 cô phụ. Nhập điểm KPI để tự tính Xếp loại & Thưởng (tự lưu trên máy).'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                {isEn ? 'Excellent:' : 'Xuất sắc:'} {summaryStats.excellentCount}/17
              </span>
              <span className="px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold text-orange-800">
                {isEn ? 'Projected Bonus:' : 'Tổng thưởng dự kiến:'} {fmtVND(summaryStats.totalBonus)}
              </span>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                ['all', isEn ? 'All (17)' : 'Tất cả (17)'],
                ['main', isEn ? 'Lead Teachers (08)' : 'GV Chủ nhiệm (08)'],
                ['sub', isEn ? 'Assistants (09)' : 'GV Phụ (09)'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRoleFilter(id)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                    roleFilter === id
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isEn ? 'Search name, code, class...' : 'Tìm tên cô, mã, lớp...'}
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800"
              />
              <button
                type="button"
                onClick={() => setTeacherScores({})}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-orange-50 hover:text-orange-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isEn ? 'Clear' : 'Xóa điểm'}
              </button>
            </div>
          </div>

          <div className="table-wrap overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-emerald-700 text-white">
                  <th className="py-2.5 px-3 text-left rounded-tl-xl">{isEn ? 'Code' : 'Mã'}</th>
                  <th className="py-2.5 px-3 text-left">{isEn ? 'Role' : 'Vị trí'}</th>
                  <th className="py-2.5 px-3 text-left">{isEn ? 'Class' : 'Lớp'}</th>
                  <th className="py-2.5 px-3 text-left">{isEn ? 'Full Name' : 'Họ tên'}</th>
                  <th className="py-2.5 px-3 text-center w-28">{isEn ? 'KPI Score' : 'Điểm KPI'}</th>
                  <th className="py-2.5 px-3 text-center">{isEn ? 'Rating' : 'Xếp loại'}</th>
                  <th className="py-2.5 px-3 text-right rounded-tr-xl">{isEn ? 'Bonus (đ)' : 'Thưởng (đ)'}</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.map((t) => {
                  const val = teacherScores[t.code] ?? '';
                  const { label, bonus } = calcKpiRankAndBonus(val, t.isMain, isEn);
                  return (
                    <tr key={t.code} className="border-b border-slate-100 hover:bg-emerald-50/30">
                      <td className="py-2 px-3 font-mono font-bold text-slate-700">{t.code}</td>
                      <td className="py-2 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            t.isMain
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-orange-50 text-orange-800 border border-orange-200'
                          }`}
                        >
                          {isEn ? t.roleEn : t.role}
                        </span>
                      </td>
                      <td className="py-2 px-3 font-bold text-slate-800">{t.cls}</td>
                      <td className="py-2 px-3 font-extrabold text-slate-900">{t.name}</td>
                      <td className="py-2 px-3 text-center">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={val}
                          onChange={(e) =>
                            setTeacherScores((prev) => ({ ...prev, [t.code]: e.target.value }))
                          }
                          placeholder="0–100"
                          className="w-20 text-center rounded-xl border border-slate-200 px-2 py-1 font-mono font-bold text-slate-800"
                        />
                      </td>
                      <td className="py-2 px-3 text-center font-bold text-slate-700">{label}</td>
                      <td className="py-2 px-3 text-right font-mono font-extrabold text-emerald-800">
                        {val !== '' ? fmtVND(bonus) : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: SELF-EVAL & DAILY CHECKLIST */}
      {tab === 'checklist' && (
        <div key="checklist" className="mx-soft-enter grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-3xl border border-emerald-100 bg-white/95 p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {isEn ? 'Appendix 1 (cont.). Daily Operations Checklist' : 'Phụ lục 1 (tiếp). Checklist vận hành hằng ngày'}
                </h3>
                <p className="text-xs text-slate-500">
                  {isEn ? 'Đ = Pass · CĐ = Needs Fix · KAD = N/A' : 'Đ = đạt · CĐ = chưa đạt · KAD = không áp dụng'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDailyChecks({})}
                className="text-xs font-bold text-orange-700 hover:underline cursor-pointer"
              >
                {isEn ? 'Reset' : 'Làm mới'}
              </button>
            </div>
            <div className="space-y-2">
              {DAILY_CHECKLIST_ITEMS.map((item) => {
                const status = dailyChecks[item.id] || '';
                return (
                  <div key={item.id} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <b className="block text-xs font-extrabold text-slate-900">
                        {isEn ? item.nameEn : item.name}
                      </b>
                      <small className="text-[11px] text-slate-500">
                        {isEn ? item.reqEn : item.req}
                      </small>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {['Đ', 'CĐ', 'KAD'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setDailyChecks((p) => ({ ...p, [item.id]: opt }))}
                          className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold border cursor-pointer transition ${
                            status === opt
                              ? opt === 'Đ'
                                ? 'bg-emerald-700 text-white border-emerald-700'
                                : opt === 'CĐ'
                                ? 'bg-rose-600 text-white border-rose-600'
                                : 'bg-slate-600 text-white border-slate-600'
                              : 'bg-white text-slate-600 border-slate-200'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-orange-100 bg-white/95 p-5 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {isEn ? 'Appendix 1. Personal KPI Sheet (Self-Eval)' : 'Phụ lục 1. Phiếu KPI cá nhân (Tự chấm thử)'}
                </h3>
                <p className="text-xs text-slate-500">
                  {isEn ? 'Total:' : 'Tổng tự chấm:'}{' '}
                  <b className="text-emerald-800 font-mono">{selfTotal}/100</b> ·{' '}
                  {isEn ? 'Rating:' : 'Xếp loại:'} <b className="text-orange-700">{selfResult.label}</b> ·{' '}
                  {isEn ? 'Bonus:' : 'Thưởng:'}{' '}
                  <b className="text-emerald-800 font-mono">{fmtVND(selfResult.bonus)}</b>
                </p>
              </div>
              <div className="flex rounded-xl border border-slate-200 p-0.5 bg-slate-50 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setSelfRole('main')}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                    selfRole === 'main' ? 'bg-emerald-700 text-white' : 'text-slate-600'
                  }`}
                >
                  {isEn ? 'Lead' : 'GV Chính'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelfRole('sub')}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                    selfRole === 'sub' ? 'bg-orange-600 text-white' : 'text-slate-600'
                  }`}
                >
                  {isEn ? 'Assistant' : 'GV Phụ'}
                </button>
              </div>
            </div>

            <div className="max-h-[460px] overflow-y-auto space-y-1.5 pr-1">
              {selfItems.map((item) => {
                const key = `${selfRole}-${item.code}`;
                const val = key in selfScores ? selfScores[key] : item.points;
                return (
                  <div key={item.code} className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 px-3 py-2 text-xs">
                    <div className="min-w-0">
                      <b className="text-slate-900">
                        <span className="font-mono text-emerald-700 mr-1.5">{item.code}</span>
                        {isEn ? item.nameEn : item.name}
                      </b>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <input
                        type="number"
                        min={0}
                        max={item.points}
                        value={val}
                        onChange={(e) =>
                          setSelfScores((p) => ({ ...p, [key]: e.target.value }))
                        }
                        className="w-14 text-center rounded-lg border border-slate-200 px-1.5 py-1 font-mono font-bold text-slate-800"
                      />
                      <span className="font-mono text-slate-400">/ {item.points}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: FULL RULES, DAILY WORKFLOW & ROADMAP */}
      {tab === 'rules' && (
        <div key="rules" className="mx-soft-enter space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-3xl border border-emerald-100 bg-white/95 p-5 shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-emerald-700" />
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {isEn ? 'Article 3. School Culture – 2 Roots, 3 Core Foundations' : 'Điều 3. Văn hóa ứng xử – 2 cội nguồn, 3 gốc rễ'}
                </h3>
              </div>
              <div className="space-y-2">
                {CORE_VALUES_5.map((v) => (
                  <div key={v.value} className="rounded-2xl bg-emerald-50/50 border border-emerald-100 p-3">
                    <b className="text-xs font-extrabold text-emerald-900">{isEn ? v.valueEn : v.value}</b>
                    <p className="text-xs text-slate-600 mt-0.5">{isEn ? v.actionEn : v.action}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-orange-100 bg-white/95 p-5 shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-orange-600" />
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {isEn ? '10 Mandatory Rules of Conduct' : '10 quy tắc ứng xử bắt buộc'}
                </h3>
              </div>
              <ol className="space-y-1.5 text-xs text-slate-700 list-decimal pl-4">
                {(isEn ? TEN_MANDATORY_RULES_EN : TEN_MANDATORY_RULES).map((r, i) => (
                  <li key={i} className="leading-relaxed">
                    {r}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-100 bg-white/95 p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-700" />
              <h3 className="font-display text-base font-extrabold text-slate-900">
                {isEn ? 'Article 5. Daily Classroom Workflow (06:50 – 17:30)' : 'Điều 5. Một ngày làm việc của lớp (06h50 – 17h30)'}
              </h3>
            </div>
            <div className="table-wrap overflow-x-auto">
              <table className="w-full min-w-[650px] border-collapse text-xs">
                <thead>
                  <tr className="bg-emerald-700 text-white">
                    <th className="py-2 px-3 text-left w-32 rounded-tl-xl">{isEn ? 'Time Slot' : 'Khung giờ'}</th>
                    <th className="py-2 px-3 text-left">{isEn ? 'Lead Teacher' : 'GV chủ nhiệm'}</th>
                    <th className="py-2 px-3 text-left rounded-tr-xl">{isEn ? 'Assistant Teacher' : 'GV phụ'}</th>
                  </tr>
                </thead>
                <tbody>
                  {DAILY_WORKFLOW_5.map((row) => (
                    <tr key={row.time} className="border-b border-slate-100">
                      <td className="py-2 px-3 font-mono font-bold text-emerald-800 whitespace-nowrap">{row.time}</td>
                      <td className="py-2 px-3 text-slate-700">{isEn ? row.mainEn : row.main}</td>
                      <td className="py-2 px-3 text-slate-700">{isEn ? row.subEn : row.sub}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-3xl border border-emerald-100 bg-white/95 p-5 shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-700" />
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {isEn ? 'Article 16. Monthly KPI Evaluation Process' : 'Điều 16. Quy trình chấm KPI hằng tháng'}
                </h3>
              </div>
              <div className="space-y-2">
                {MONTHLY_KPI_PROCESS.map((p) => (
                  <div key={p.when} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <b className="text-emerald-800">{isEn ? p.whenEn : p.when}</b>
                      <span className="text-[11px] font-bold text-slate-500">{isEn ? p.whoEn : p.who}</span>
                    </div>
                    <p className="text-slate-600 mt-1">{isEn ? p.whatEn : p.what}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-orange-100 bg-white/95 p-5 shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-600" />
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {isEn ? 'Article 17. 2027 Rollout Roadmap' : 'Điều 17. Lộ trình triển khai năm 2027'}
                </h3>
              </div>
              <div className="space-y-2">
                {ROADMAP_2027.map((r) => (
                  <div key={r.phase} className="rounded-2xl border border-orange-100 bg-orange-50/40 p-3 text-xs">
                    <b className="text-orange-800">{isEn ? r.phaseEn : r.phase}</b>
                    <p className="text-slate-700 mt-1">{isEn ? r.focusEn : r.focus}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
                <span>
                  {isEn ? 'Leadership Representative:' : 'Đại diện Ban lãnh đạo:'} <b>{KPI_2027_META.signer}</b> ·{' '}
                  {isEn ? 'Draft for Leadership approval.' : 'Dự thảo trình Ban lãnh đạo duyệt.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
