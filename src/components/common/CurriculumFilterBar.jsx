import { useState } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Sparkles,
  Tag,
} from 'lucide-react';
import { MAM_XANH_CLASSES, SCHOOL_MONTHS } from '../../data/classes';
import { pickAgeValue } from '../../data/curriculumBridge';
import { useLang } from '../../data/i18n';

export function getSchoolYear(month) {
  return month >= 9 ? 2026 : 2027;
}

/**
 * Xác định tháng học & chỉ số tuần hiện tại dựa trên ngày thực tế (today).
 */
export function getCurrentSchoolPeriod(today = new Date()) {
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  for (const m of SCHOOL_MONTHS) {
    const ranges = getMonthWeekRanges(m, 4);
    const hit = ranges.find((r) => t >= r.mon && t <= r.sun);
    if (hit) return { month: m, weekIdx: hit.idx };
  }
  const calM = t.getMonth() + 1;
  if (SCHOOL_MONTHS.includes(calM)) {
    return { month: calM, weekIdx: 0 };
  }
  return { month: 9, weekIdx: 0 };
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

export function formatShortDate(d) {
  return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}`;
}

/**
 * Tính danh sách tuần (Thứ 2 -> Thứ 6) cho một tháng học trong năm học 2026-2027.
 */
export function getMonthWeekRanges(month, weekCount = 4) {
  const year = getSchoolYear(month);
  const firstOfMonth = new Date(year, month - 1, 1);
  const dow = firstOfMonth.getDay(); // 0=CN, 1=T2..6=T7

  // Nếu ngày 1 là T2..T6 thì lấy Thứ 2 của tuần đó; nếu là T7/CN thì lấy Thứ 2 tuần kế tiếp
  const firstMonday = new Date(firstOfMonth);
  if (dow === 0) {
    firstMonday.setDate(2);
  } else if (dow === 6) {
    firstMonday.setDate(3);
  } else {
    firstMonday.setDate(1 - (dow - 1));
  }

  const count = Math.max(1, weekCount);
  return Array.from({ length: count }, (_, idx) => {
    const mon = new Date(firstMonday);
    mon.setDate(firstMonday.getDate() + idx * 7);
    const days = Array.from({ length: 5 }, (__, dIdx) => {
      const day = new Date(mon);
      day.setDate(mon.getDate() + dIdx);
      return day;
    });
    const sun = new Date(mon);
    sun.setDate(mon.getDate() + 6);
    return {
      idx,
      mon,
      fri: days[4],
      sun,
      days,
      label: `${formatShortDate(mon)} – ${formatShortDate(days[4])}`,
    };
  });
}

function buildCalendarCells(month) {
  const year = getSchoolYear(month);
  const firstOfMonth = new Date(year, month - 1, 1);
  const dow = firstOfMonth.getDay(); // 0=CN..6=T7
  const offsetToMonday = dow === 0 ? 6 : dow - 1;
  const gridStart = new Date(firstOfMonth);
  gridStart.setDate(firstOfMonth.getDate() - offsetToMonday);

  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    return {
      date: d,
      inMonth: d.getMonth() === month - 1 && d.getFullYear() === year,
      isWeekend: d.getDay() === 0 || d.getDay() === 6,
    };
  });
}

function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function CurriculumFilterBar({
  ageIdx,
  onChangeAge,
  month,
  onChangeMonth,
  weekIdx,
  onChangeWeek,
  weeks = [],
  classNameValue,
  onChangeClassName,
  showClassName = false,
}) {
  const { lang, t } = useLang();
  const [mode, setMode] = useState('calendar'); // 'grid' | 'calendar'
  const safeW = weekIdx < weeks.length ? weekIdx : 0;
  const weekRanges = getMonthWeekRanges(month, weeks.length || 4);
  const activeRange = weekRanges[safeW] || weekRanges[0];
  const year = getSchoolYear(month);

  const monthPos = SCHOOL_MONTHS.indexOf(month);
  const prevMonth = () => {
    const nextIdx = (monthPos - 1 + SCHOOL_MONTHS.length) % SCHOOL_MONTHS.length;
    onChangeMonth(SCHOOL_MONTHS[nextIdx]);
    onChangeWeek(0);
  };
  const nextMonth = () => {
    const nextIdx = (monthPos + 1) % SCHOOL_MONTHS.length;
    onChangeMonth(SCHOOL_MONTHS[nextIdx]);
    onChangeWeek(0);
  };

  const jumpToDate = (dateStr) => {
    if (!dateStr) return;
    const picked = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(picked.getTime())) return;
    const m = picked.getMonth() + 1;
    const targetMonth = SCHOOL_MONTHS.includes(m) ? m : 9;
    onChangeMonth(targetMonth);

    const ranges = getMonthWeekRanges(targetMonth, 4);
    const foundIdx = ranges.findIndex(
      (r) => picked >= r.mon && picked <= r.sun
    );
    onChangeWeek(foundIdx >= 0 ? foundIdx : 0);
  };

  const calendarCells = buildCalendarCells(month);
  const findWeekIdxForDate = (d) =>
    weekRanges.findIndex((r) => d >= r.mon && d <= r.sun);

  const activeWeekObj = weeks[safeW];
  const activeTheme = activeWeekObj ? pickAgeValue(activeWeekObj.t, ageIdx) : '';

  return (
    <div className="no-print rounded-3xl border border-emerald-100 bg-white/95 p-4 sm:p-5 shadow-xs space-y-4">
      {/* 1. Chọn nhóm lớp (5 lớp chuẩn Mầm Xanh) */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
            {t.step1Class}
          </span>
          {showClassName && (
            <div className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-emerald-700" />
              <input
                id="mx-lop"
                value={classNameValue}
                onChange={(e) => onChangeClassName?.(e.target.value)}
                placeholder={t.classNamePh}
                className="w-48 sm:w-56 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-emerald-600"
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {MAM_XANH_CLASSES.map((c) => {
            const active = ageIdx === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  onChangeAge(c.id);
                  onChangeWeek(0);
                }}
                className={`px-3 py-2.5 rounded-xl border text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? 'bg-emerald-700 border-emerald-700 text-white shadow-sm'
                    : 'bg-slate-50/60 border-slate-200 text-slate-800 hover:border-emerald-500 hover:bg-emerald-50/40'
                }`}
              >
                <div>
                  <b className="block text-sm leading-tight">{c.short}</b>
                  <small
                    className={`block text-[11px] mt-0.5 ${
                      active ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {lang === 'en' ? c.ageEn : c.age}
                  </small>
                </div>
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    active
                      ? 'bg-orange-300 ring-2 ring-white/40'
                      : c.tone === 'warm'
                      ? 'bg-orange-400/70'
                      : 'bg-emerald-500/70'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Thanh chuyển chế độ xem: Theo Lịch / Theo Chủ đề & Tuần */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 p-1 gap-1">
          <button
            type="button"
            onClick={() => setMode('calendar')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              mode === 'calendar'
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            {t.modeCalendar}
          </button>
          <button
            type="button"
            onClick={() => setMode('grid')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              mode === 'grid'
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            {t.modeGrid}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {activeRange && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
              <CalendarDays className="w-3.5 h-3.5 text-emerald-600" />
              {t.weekLabel} {safeW + 1} · {activeRange.label}/{year}
            </span>
          )}
          {activeTheme && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-800 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              {activeTheme}
            </span>
          )}
        </div>
      </div>

      {/* 3A. Chế độ chọn theo LỊCH */}
      {mode === 'calendar' ? (
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-4 items-start">
          {/* Lịch tháng tương tác */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={prevMonth}
                className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:border-emerald-500 flex items-center justify-center cursor-pointer"
                aria-label="Tháng trước"
              >
                <ChevronLeft className="w-4 h-4 text-slate-700" />
              </button>
              <div className="text-center">
                <b className="font-display text-base text-emerald-900">
                  {t.monthLabel} {month} / {year}
                </b>
                <span className="block text-[10px] font-semibold text-slate-500">
                  {t.pickDayHint}
                </span>
              </div>
              <button
                type="button"
                onClick={nextMonth}
                className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:border-emerald-500 flex items-center justify-center cursor-pointer"
                aria-label="Tháng sau"
              >
                <ChevronRight className="w-4 h-4 text-slate-700" />
              </button>
            </div>

            {/* Chọn nhanh 9 tháng học */}
            <div className="grid grid-cols-5 sm:grid-cols-9 gap-1.5">
              {SCHOOL_MONTHS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    onChangeMonth(m);
                    onChangeWeek(0);
                  }}
                  className={`py-1 rounded-md text-[11px] font-bold cursor-pointer transition ${
                    month === m
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-500'
                  }`}
                >
                  T{m}
                </button>
              ))}
            </div>

            {/* Lưới ngày T2 - CN */}
            <div>
              <div className="grid grid-cols-7 text-center text-[10px] font-extrabold uppercase text-slate-400 mb-1">
                <span>T2</span>
                <span>T3</span>
                <span>T4</span>
                <span>T5</span>
                <span>T6</span>
                <span className="text-orange-500">T7</span>
                <span className="text-orange-500">CN</span>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {calendarCells.map(({ date, inMonth, isWeekend }, idx) => {
                  const mappedW = findWeekIdxForDate(date);
                  const isActiveWeek = mappedW === safeW && !isWeekend;
                  const isMapped = mappedW >= 0 && !isWeekend;
                  const isToday = sameDay(date, new Date());

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={mappedW < 0}
                      onClick={() => {
                        if (mappedW >= 0) onChangeWeek(mappedW);
                      }}
                      className={`h-8 rounded-lg text-xs font-semibold transition flex items-center justify-center relative ${
                        isActiveWeek
                          ? 'bg-emerald-700 text-white font-bold shadow-xs cursor-pointer'
                          : isMapped
                          ? 'bg-white border border-slate-200 text-slate-800 hover:border-emerald-500 hover:bg-emerald-50 cursor-pointer'
                          : isWeekend && mappedW >= 0
                          ? 'bg-orange-50/40 text-orange-400 hover:bg-orange-100/60 cursor-pointer'
                          : 'text-slate-300 cursor-default'
                      } ${!inMonth && mappedW < 0 ? 'opacity-40' : ''}`}
                    >
                      {date.getDate()}
                      {isToday && (
                        <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-orange-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Nhảy nhanh tới ngày */}
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/70">
              <label htmlFor="mx-jump-date" className="text-[11px] font-bold text-slate-500">
                {t.jumpDate}
              </label>
              <input
                id="mx-jump-date"
                type="date"
                onChange={(e) => jumpToDate(e.target.value)}
                className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-700 focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          {/* Danh sách tuần của tháng đang chọn */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                {t.weeksInMonth} {month}/{year}
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                {weeks.length} {t.teachingWeeks}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {weeks.map((w, i) => {
                const active = safeW === i;
                const rng = weekRanges[i];
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onChangeWeek(i)}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer flex items-start justify-between gap-2 ${
                      active
                        ? 'bg-emerald-700 border-emerald-700 text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500 hover:bg-emerald-50/30'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <b className="text-sm">{t.weekLabel} {i + 1}</b>
                        {rng && (
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                              active
                                ? 'bg-emerald-600 text-emerald-50'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {rng.label}
                          </span>
                        )}
                      </div>
                      <small
                        className={`block text-xs mt-1 line-clamp-1 ${
                          active ? 'text-emerald-100' : 'text-slate-500'
                        }`}
                      >
                        {pickAgeValue(w.t, ageIdx)}
                      </small>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Lịch Thứ 2 -> Thứ 6 của tuần đang chọn */}
            {activeRange && (
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3">
                <div className="text-[11px] font-bold text-emerald-800 mb-2">
                  {t.weekSchedule} {safeW + 1} ({lang === 'en' ? 'Mon – Fri' : 'Thứ 2 – Thứ 6'}):
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {activeRange.days.map((d, i) => (
                    <div
                      key={i}
                      className="rounded-lg bg-white border border-emerald-100 px-2 py-1.5 text-center"
                    >
                      <span className="block text-[10px] font-bold text-slate-400">
                        {lang === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i] : `Thứ ${i + 2}`}
                      </span>
                      <b className="font-mono text-xs text-emerald-800">
                        {formatShortDate(d)}
                      </b>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* 3B. Chế độ chọn gọn Theo Tháng & Tuần */
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-extrabold uppercase text-slate-400 mr-1">
              {t.monthLabel}:
            </span>
            {SCHOOL_MONTHS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  onChangeMonth(m);
                  onChangeWeek(0);
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition ${
                  month === m
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-500'
                }`}
              >
                {t.monthLabel} {m}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {weeks.map((w, i) => {
              const active = safeW === i;
              const rng = weekRanges[i];
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => onChangeWeek(i)}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition ${
                    active
                      ? 'bg-emerald-700 border-emerald-700 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <b className="text-sm">{t.weekLabel} {i + 1}</b>
                    {rng && (
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          active
                            ? 'bg-emerald-600 text-emerald-50'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {rng.label}
                      </span>
                    )}
                  </div>
                  <small
                    className={`block text-xs mt-1 ${
                      active ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {pickAgeValue(w.t, ageIdx)}
                  </small>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
