import { useEffect, useMemo, useRef, useState } from 'react';
import {
  EXCEL_STYLES,
  XLSX,
  applyRowHeights,
  makePastelCellStyle,
  setCellStyle,
} from '../../utils/excelStyler';
import {
  CalendarDays,
  Check,
  Edit3,
  FileDown,
  Filter,
  Globe,
  Printer,
  RotateCcw,
  Sparkles,
  Upload,
  Users,
  X,
} from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { useLang } from '../../data/i18n';
import { getPastelTheme } from '../../data/pastelThemes';
import {
  DEFAULT_ENGLISH_WEEKS,
  ENGLISH_CLASSES,
  ENGLISH_TEACHERS,
  WEEK_DAYS,
} from '../../data/englishScheduleData';

const STORAGE_KEY = 'mx-english-schedule-v1';

const teacherById = (id) => ENGLISH_TEACHERS.find((t) => t.id === id) || ENGLISH_TEACHERS[0];

function parseDMY(str) {
  const m = String(str || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
}

function findCurrentEnglishWeekId(weeks, today = new Date()) {
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  for (const w of weeks) {
    const mon = parseDMY(w.dates?.mon);
    const end = parseDMY(w.dates?.sat) || parseDMY(w.dates?.fri);
    if (mon && end) {
      const sun = new Date(end);
      sun.setDate(end.getDate() + 1);
      if (t >= mon && t <= sun) return w.id;
    }
  }
  return weeks[0]?.id || '2026-12-w4';
}

const parseCellText = (raw) => {
  const txt = String(raw || '').trim();
  if (!txt) return null;
  const program = /\bGS\b/i.test(txt) ? 'GS' : /\bLS\b/i.test(txt) ? 'LS' : '';
  const durMatch = txt.match(/\((\s*\d+\s*m)\)/i);
  const duration = durMatch ? durMatch[1].replace(/\s+/g, '') : '';
  let cls = txt
    .replace(/\(\s*\d+\s*m\s*\)/gi, '')
    .replace(/[-–]\s*(LS|GS|Test|Activity)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (/^Moutain/i.test(cls)) cls = cls.replace(/^Moutain/i, 'Mountain');
  return { cls: cls || txt, program: program || 'LS', duration: duration || '20m', teacher: 'phuong' };
};

export default function LichTiengAnhPage() {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const fileRef = useRef(null);

  const [weeks, setWeeks] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {}
    return DEFAULT_ENGLISH_WEEKS;
  });

  const [weekId, setWeekId] = useState(() => findCurrentEnglishWeekId(weeks));
  const [filterTeacher, setFilterTeacher] = useState('all');
  const [filterClass, setFilterClass] = useState('all');
  const [filterProgram, setFilterProgram] = useState('all');
  const [showEmptyMorning, setShowEmptyMorning] = useState(false);
  const [editingCell, setEditingCell] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(weeks));
    } catch {}
  }, [weeks]);

  const activeWeek = useMemo(
    () => weeks.find((w) => w.id === weekId) || weeks[0],
    [weeks, weekId]
  );

  const visibleRows = useMemo(() => {
    if (!activeWeek) return [];
    const hasAnyMorning = activeWeek.rows.some(
      (r) => r.session === 'morning' && Object.keys(r.cells || {}).length > 0
    );
    return activeWeek.rows.filter((r) => {
      if (r.session === 'morning' && !hasAnyMorning && !showEmptyMorning) return false;
      return true;
    });
  }, [activeWeek, showEmptyMorning]);

  const teacherStats = useMemo(() => {
    const counts = {};
    ENGLISH_TEACHERS.forEach((t) => {
      counts[t.id] = 0;
    });
    if (!activeWeek) return counts;
    activeWeek.rows.forEach((r) => {
      Object.values(r.cells || {}).forEach((cell) => {
        if (cell && cell.teacher && counts[cell.teacher] !== undefined) {
          counts[cell.teacher] += 1;
        }
      });
    });
    return counts;
  }, [activeWeek]);

  const matchesFilter = (cell) => {
    if (!cell) return true;
    if (filterTeacher !== 'all' && cell.teacher !== filterTeacher) return false;
    if (filterProgram !== 'all' && cell.program !== filterProgram) return false;
    if (filterClass !== 'all' && !cell.cls.toLowerCase().includes(filterClass.toLowerCase())) {
      return false;
    }
    return true;
  };

  const handleSaveCell = (rowId, dayKey, value) => {
    setWeeks((prev) =>
      prev.map((w) => {
        if (w.id !== activeWeek.id) return w;
        return {
          ...w,
          rows: w.rows.map((r) => {
            if (r.id !== rowId) return r;
            const nextCells = { ...(r.cells || {}) };
            if (!value) delete nextCells[dayKey];
            else nextCells[dayKey] = value;
            return { ...r, cells: nextCells };
          }),
        };
      })
    );
    setEditingCell(null);
  };

  const handleDownloadTemplate = () => {
    const wb = XLSX.utils.book_new();
    const morningRows = (activeWeek?.rows || []).filter((r) => r.session === 'morning');
    const afternoonRows = (activeWeek?.rows || []).filter((r) => r.session === 'afternoon');
    const formatCell = (r, d) => {
      const c = r.cells?.[d.key];
      if (!c) return '';
      const tName = teacherById(c.teacher).name;
      return `${c.cls}-${c.program} (${c.duration}) [${tName}]`;
    };
    const aoa = [
      ["MẦM XANH'S SCHEDULE"],
      [activeWeek?.titleEn || 'WEEK SCHEDULE'],
      ['Day', ...WEEK_DAYS.map((d) => d.en)],
      ['Date', ...WEEK_DAYS.map((d) => activeWeek?.dates?.[d.key] || ''), '', ENGLISH_TEACHERS[0]?.name || ''],
      ['Morning', '', '', '', '', '', '', '', ENGLISH_TEACHERS[1]?.name || ''],
      ...morningRows.map((r, i) => [
        r.time,
        ...WEEK_DAYS.map((d) => formatCell(r, d)),
        '',
        ENGLISH_TEACHERS[i + 2]?.name || '',
      ]),
      ['Afternoon'],
      ...afternoonRows.map((r) => [r.time, ...WEEK_DAYS.map((d) => formatCell(r, d))]),
    ];
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    const afternoonHeaderRow = 5 + morningRows.length;
    ws['!merges'] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 6 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: 6 } },
      { s: { r: 4, c: 0 }, e: { r: 4, c: 6 } },
      { s: { r: afternoonHeaderRow, c: 0 }, e: { r: afternoonHeaderRow, c: 6 } },
    ];
    ws['!cols'] = [{ wch: 18 }, ...WEEK_DAYS.map(() => ({ wch: 24 })), { wch: 4 }, { wch: 16 }];
    applyRowHeights(ws, aoa, 24);

    for (let c = 0; c <= 6; c += 1) {
      setCellStyle(ws, 0, c, EXCEL_STYLES.titleBanner);
      setCellStyle(ws, 1, c, EXCEL_STYLES.subBanner);
      setCellStyle(ws, 2, c, EXCEL_STYLES.tableHeader);
      setCellStyle(ws, 3, c, EXCEL_STYLES.metaValue);
      setCellStyle(ws, 4, c, EXCEL_STYLES.sessionCol);
      setCellStyle(ws, afternoonHeaderRow, c, EXCEL_STYLES.sessionCol);
    }
    const styleDataRow = (rIdx, rowObj) => {
      setCellStyle(ws, rIdx, 0, EXCEL_STYLES.timeCol);
      WEEK_DAYS.forEach((d, dIdx) => {
        const cell = rowObj?.cells?.[d.key];
        if (cell) {
          const tHex = teacherById(cell.teacher).hex || 'FFFFFF';
          setCellStyle(ws, rIdx, dIdx + 1, makePastelCellStyle(tHex, true, true));
        } else {
          setCellStyle(ws, rIdx, dIdx + 1, EXCEL_STYLES.cellDefault);
        }
      });
    };
    morningRows.forEach((rObj, idx) => styleDataRow(5 + idx, rObj));
    afternoonRows.forEach((rObj, idx) => styleDataRow(afternoonHeaderRow + 1 + idx, rObj));
    ENGLISH_TEACHERS.forEach((t, idx) => {
      if (aoa[3 + idx] && aoa[3 + idx][8]) {
        setCellStyle(ws, 3 + idx, 8, makePastelCellStyle(t.hex, true, true));
      }
    });
    XLSX.utils.book_append_sheet(wb, ws, 'Schedule');
    XLSX.writeFile(wb, `Mau-LichTiengAnh-${activeWeek?.id || 'week'}.xlsx`);
  };

  const handleUploadExcel = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: 'array' });
      const sheetName = wb.SheetNames[wb.SheetNames.length - 1];
      const ws = wb.Sheets[sheetName];
      const rowsAoA = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });

      const dateRow = rowsAoA.find((r) => String(r[0] || '').toLowerCase().includes('date')) || [];
      const dates = {};
      WEEK_DAYS.forEach((d, idx) => {
        const val = dateRow[idx + 1];
        if (typeof val === 'number') {
          const parsed = XLSX.SSF.parse_date_code(val);
          if (parsed) {
            dates[d.key] = `${String(parsed.d).padStart(2, '0')}/${String(parsed.m).padStart(2, '0')}/${parsed.y}`;
            return;
          }
        }
        dates[d.key] = String(val || '').trim();
      });

      const parsedRows = [];
      let currentSession = 'morning';
      rowsAoA.forEach((r, idx) => {
        const colA = String(r[0] || '').trim();
        if (!colA) return;
        if (/^morning/i.test(colA)) {
          currentSession = 'morning';
          return;
        }
        if (/^afternoon/i.test(colA)) {
          currentSession = 'afternoon';
          return;
        }
        if (/^(mam xanh|mầm xanh|schedule|week|time|day|date|\d+(st|nd|rd|th)\s+week)/i.test(colA)) {
          return;
        }
        if (!/\d{1,2}[:.]\d{2}/.test(colA)) return;

        const cells = {};
        WEEK_DAYS.forEach((d, dIdx) => {
          const rawCell = String(r[dIdx + 1] || '').trim();
          if (!rawCell) return;
          const parsed = parseCellText(rawCell);
          if (!parsed) return;
          const tMatch = rawCell.match(/\[(Ms\s+[^\]]+)\]/i);
          if (tMatch) {
            const foundT = ENGLISH_TEACHERS.find(
              (t) => t.name.toLowerCase() === tMatch[1].trim().toLowerCase()
            );
            if (foundT) parsed.teacher = foundT.id;
          }
          cells[d.key] = parsed;
        });

        parsedRows.push({
          id: `up-${idx}`,
          session: currentSession,
          time: colA,
          cells,
        });
      });

      if (parsedRows.length === 0) {
        throw new Error(isEn ? 'No time rows found in sheet.' : 'Không tìm thấy dòng khung giờ hợp lệ trong file Excel.');
      }

      const newId = `upload-${Date.now()}`;
      const titleText = String(rowsAoA[1]?.[0] || sheetName).trim();
      const newWeek = {
        id: newId,
        titleVi: `${titleText} (Đã tải lên)`,
        titleEn: `${titleText} (Uploaded)`,
        dates,
        notes: {},
        rows: parsedRows,
      };
      setWeeks((prev) => [newWeek, ...prev]);
      setWeekId(newId);
      setNotice({
        type: 'ok',
        text: isEn
          ? `Imported "${sheetName}" from "${file.name}".`
          : `Đã nhập lịch "${sheetName}" từ file "${file.name}".`,
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err?.message || (isEn ? 'Failed to parse Excel file.' : 'Không đọc được file Excel.'),
      });
    }
  };

  const handleResetDefault = () => {
    setWeeks(DEFAULT_ENGLISH_WEEKS);
    setWeekId(DEFAULT_ENGLISH_WEEKS[0].id);
    setFilterTeacher('all');
    setFilterClass('all');
    setFilterProgram('all');
    setNotice({
      type: 'ok',
      text: isEn ? 'Restored default December schedule.' : 'Đã khôi phục lịch Tiếng Anh mặc định.',
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={isEn ? 'ENGLISH CURRICULUM · MẦM XANH PRESCHOOL' : 'CHUYÊN MÔN · MẦM XANH PRESCHOOL'}
        title={isEn ? 'Weekly English Teaching Schedule' : 'Lịch học Tiếng Anh theo tuần'}
        subtitle={
          isEn
            ? 'Littleseed (Dew, Leaf, Cloud) & Grapeseed (River, Mountain) timetable by teacher and time slot.'
            : 'Thời khóa biểu chương trình Littleseed (Dew, Leaf, Cloud) & Grapeseed (River, Mountain) theo từng giáo viên và khung giờ.'
        }
        actions={
          <>
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              {isEn ? 'Download Template (.xlsx)' : 'Tải file mẫu (.xlsx)'}
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              {isEn ? 'Upload Schedule' : 'Upload lịch (.xlsx)'}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".xlsx,.xls"
              onChange={handleUploadExcel}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              {isEn ? 'Print' : 'In lịch'}
            </button>
          </>
        }
      />

      {notice && (
        <div
          className={`no-print flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border text-xs font-bold ${
            notice.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} className="p-1 hover:opacity-70 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Teacher Summary Cards (Pastel per teacher) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {ENGLISH_TEACHERS.map((teacher, idx) => {
          const theme = getPastelTheme(idx);
          const count = teacherStats[teacher.id] || 0;
          const active = filterTeacher === teacher.id;
          return (
            <button
              key={teacher.id}
              type="button"
              style={{ animationDelay: `${idx * 55}ms` }}
              onClick={() => setFilterTeacher(active ? 'all' : teacher.id)}
              className={`mx-soft-enter mx-soft-card text-left rounded-2xl border p-3.5 cursor-pointer ${
                active
                  ? 'ring-2 ring-emerald-500 border-emerald-400 bg-white shadow-sm'
                  : `${theme.card} ${theme.border} hover:shadow-sm`
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                  <span className={`w-2.5 h-2.5 rounded-full ${teacher.dot}`} />
                  {teacher.name}
                </span>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${teacher.bg} ${teacher.border} ${teacher.text}`}>
                  {count} {isEn ? 'slots' : 'tiết'}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                {active
                  ? isEn ? 'Filtering · Click to clear' : 'Đang lọc · Bấm để bỏ'
                  : isEn ? 'Click to filter slots' : 'Bấm để lọc tiết dạy'}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filters & Week Selector */}
      <div className="no-print rounded-3xl border border-emerald-100 bg-white/90 backdrop-blur p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 uppercase tracking-wider">
              <CalendarDays className="w-4 h-4" />
              {isEn ? 'Week:' : 'Tuần học:'}
            </span>
            <select
              value={activeWeek?.id || ''}
              onChange={(e) => setWeekId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              {weeks.map((w) => (
                <option key={w.id} value={w.id}>
                  {isEn ? w.titleEn : w.titleVi}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">
              <Filter className="w-3.5 h-3.5 text-emerald-700" />
              <select
                value={filterProgram}
                onChange={(e) => setFilterProgram(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700"
              >
                <option value="all">{isEn ? 'All Programs' : 'Tất cả chương trình'}</option>
                <option value="LS">Littleseed (LS)</option>
                <option value="GS">Grapeseed (GS)</option>
              </select>
            </div>

            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700"
            >
              <option value="all">{isEn ? 'All Classes' : 'Tất cả các lớp'}</option>
              {ENGLISH_CLASSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id} ({c.program})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowEmptyMorning((v) => !v)}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                showEmptyMorning
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {showEmptyMorning
                ? isEn ? 'Hide Morning Slots' : 'Ẩn ca sáng trống'
                : isEn ? 'Show Morning Slots' : 'Hiện ca sáng'}
            </button>

            <button
              type="button"
              onClick={handleResetDefault}
              title={isEn ? 'Reset to default schedule' : 'Khôi phục dữ liệu mặc định'}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-orange-50 hover:text-orange-700 text-xs font-bold text-slate-600 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isEn ? 'Reset' : 'Mặc định'}
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
          <span className="inline-flex items-center gap-1 font-bold text-emerald-800">
            <Globe className="w-3.5 h-3.5" />
            <b>LS</b> = Littleseed (Dew 1, Dew 2, Leaf 1, Leaf 2, Cloud 1, Cloud 2)
          </span>
          <span className="inline-flex items-center gap-1 font-bold text-orange-700">
            <Sparkles className="w-3.5 h-3.5" />
            <b>GS</b> = Grapeseed (River, Mountain)
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Edit3 className="w-3.5 h-3.5" />
            {isEn ? 'Click any cell to edit' : 'Bấm vào ô bất kỳ để chỉnh sửa'}
          </span>
        </div>
      </div>

      {/* Main Schedule Table */}
      <div className="rounded-3xl border border-emerald-100 bg-white/95 backdrop-blur shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 bg-gradient-to-r from-emerald-50/80 via-white to-orange-50/80 border-b border-emerald-100 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-900">
              {isEn ? activeWeek?.titleEn : activeWeek?.titleVi}
            </h2>
            <p className="text-xs text-slate-500">
              Mầm Xanh Preschool · {isEn ? 'English Teaching Timetable' : 'Lịch giảng dạy Tiếng Anh'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
            <Users className="w-3.5 h-3.5" />
            {ENGLISH_TEACHERS.length} {isEn ? 'Teachers' : 'Giáo viên'}
          </span>
        </div>

        <div className="table-wrap overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-xs">
            <thead>
              <tr className="bg-emerald-50/70 text-slate-800 border-b border-emerald-100">
                <th className="py-3 px-3 text-left font-extrabold w-36 border-r border-emerald-100">
                  {isEn ? 'Time' : 'Khung giờ'}
                </th>
                {WEEK_DAYS.map((day) => (
                  <th
                    key={day.key}
                    className="py-2.5 px-2.5 text-center font-extrabold border-r last:border-r-0 border-emerald-100"
                  >
                    <span className="block text-xs text-slate-900">
                      {isEn ? day.en : `${day.vi} (${day.en})`}
                    </span>
                    <span className="block text-[11px] font-mono font-semibold text-emerald-700 mt-0.5">
                      {activeWeek?.dates?.[day.key] || '—'}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row, rIdx) => {
                const prevRow = visibleRows[rIdx - 1];
                const showSessionHeader = !prevRow || prevRow.session !== row.session;
                return (
                  <FragmentRow
                    key={row.id}
                    row={row}
                    showSessionHeader={showSessionHeader}
                    isEn={isEn}
                    activeWeek={activeWeek}
                    matchesFilter={matchesFilter}
                    onEdit={(dayKey, cell) =>
                      setEditingCell({
                        rowId: row.id,
                        time: row.time,
                        dayKey,
                        cell: cell || { cls: 'Dew 1', program: 'LS', duration: '20m', teacher: 'hai' },
                      })
                    }
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inline Edit Modal */}
      {editingCell && (
        <CellEditorModal
          editingCell={editingCell}
          isEn={isEn}
          onClose={() => setEditingCell(null)}
          onSave={(val) => handleSaveCell(editingCell.rowId, editingCell.dayKey, val)}
        />
      )}
    </div>
  );
}

function FragmentRow({ row, showSessionHeader, isEn, activeWeek, matchesFilter, onEdit }) {
  return (
    <>
      {showSessionHeader && (
        <tr className="bg-sky-50/70 border-y border-sky-100">
          <td colSpan={7} className="py-1.5 px-3 text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            {row.session === 'morning'
              ? isEn ? 'Morning Session' : 'Buổi sáng (Morning)'
              : isEn ? 'Afternoon Session' : 'Buổi chiều (Afternoon)'}
          </td>
        </tr>
      )}
      <tr className="border-b border-slate-100 hover:bg-slate-50/40 transition">
        <td className="py-2.5 px-3 font-mono font-bold text-slate-700 bg-slate-50/60 border-r border-slate-100 whitespace-nowrap">
          {row.time}
        </td>
        {WEEK_DAYS.map((day) => {
          const cell = row.cells?.[day.key];
          const dayNote = activeWeek?.notes?.[day.key];
          const visible = matchesFilter(cell);
          const teacher = cell ? teacherById(cell.teacher) : null;

          return (
            <td
              key={day.key}
              onClick={() => onEdit(day.key, cell)}
              className="p-1.5 border-r last:border-r-0 border-slate-100 align-middle cursor-pointer hover:bg-emerald-50/30 transition"
            >
              {cell ? (
                <div
                  className={`rounded-xl border px-2.5 py-2 transition ${teacher.bg} ${teacher.border} ${
                    visible ? 'opacity-100' : 'opacity-25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-extrabold text-slate-900 truncate">{cell.cls}</span>
                    <span
                      className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md ${
                        cell.program === 'GS'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-white/80 text-emerald-800'
                      }`}
                    >
                      {cell.program}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-1 text-[10px]">
                    <span className={`font-bold inline-flex items-center gap-1 ${teacher.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${teacher.dot}`} />
                      {teacher.name}
                    </span>
                    <span className="font-mono text-slate-500">{cell.duration}</span>
                  </div>
                </div>
              ) : dayNote ? (
                <div className="text-center text-[10px] font-semibold text-rose-500/80 py-2 px-1">
                  {dayNote}
                </div>
              ) : (
                <div className="h-10 rounded-xl border border-dashed border-transparent hover:border-slate-200 flex items-center justify-center text-slate-300 text-[10px]">
                  +
                </div>
              )}
            </td>
          );
        })}
      </tr>
    </>
  );
}

function CellEditorModal({ editingCell, isEn, onClose, onSave }) {
  const [cls, setCls] = useState(editingCell.cell.cls);
  const [program, setProgram] = useState(editingCell.cell.program);
  const [duration, setDuration] = useState(editingCell.cell.duration);
  const [teacher, setTeacher] = useState(editingCell.cell.teacher);

  const dayMeta = WEEK_DAYS.find((d) => d.key === editingCell.dayKey);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-display text-base font-extrabold text-slate-900">
              {isEn ? 'Edit English Slot' : 'Chỉnh sửa tiết Tiếng Anh'}
            </h3>
            <p className="text-xs text-slate-500">
              {isEn ? dayMeta?.en : dayMeta?.vi} · {editingCell.time}
            </p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">{isEn ? 'Class' : 'Lớp'}</label>
            <select
              value={cls}
              onChange={(e) => {
                const nextCls = e.target.value;
                setCls(nextCls);
                const found = ENGLISH_CLASSES.find((c) => c.id === nextCls);
                if (found) {
                  setProgram(found.program);
                  setDuration(found.program === 'GS' ? '30m' : '20m');
                }
              }}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 font-bold text-slate-800"
            >
              {ENGLISH_CLASSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">{isEn ? 'Program' : 'Chương trình'}</label>
            <select
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 font-bold text-slate-800"
            >
              <option value="LS">Littleseed (LS)</option>
              <option value="GS">Grapeseed (GS)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">{isEn ? 'Teacher' : 'Giáo viên'}</label>
            <select
              value={teacher}
              onChange={(e) => setTeacher(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 font-bold text-slate-800"
            >
              {ENGLISH_TEACHERS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">{isEn ? 'Duration' : 'Thời lượng'}</label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 font-bold text-slate-800"
            >
              <option value="20m">20m</option>
              <option value="30m">30m</option>
              <option value="40m">40m</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onSave(null)}
            className="px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100 cursor-pointer"
          >
            {isEn ? 'Clear slot' : 'Xóa tiết này'}
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer"
            >
              {isEn ? 'Cancel' : 'Hủy'}
            </button>
            <button
              type="button"
              onClick={() => onSave({ cls, program, duration, teacher })}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              {isEn ? 'Save' : 'Lưu'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
