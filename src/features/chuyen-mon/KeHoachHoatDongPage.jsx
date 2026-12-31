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
  Lock,
  Printer,
  RotateCcw,
  Sparkles,
  Unlock,
  Upload,
  UserCheck,
  X,
} from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { MAM_XANH_CLASSES } from '../../data/classes';
import { useLang } from '../../data/i18n';
import {
  ACTIVITY_DAYS,
  DEFAULT_ACTIVITY_SCHEDULES,
  SIGNATURE_SUBJECTS,
  matchSignatureSubject,
  translateActivityToEn,
} from '../../data/dailyActivityScheduleData';

const STORAGE_KEY = 'mx-daily-activity-schedules-v1';

const buildStarterRows = (className, classIdx) => {
  const isMountain = classIdx === 4;
  return [
    { id: 's1', session: 'morning', time: '07:00–08:00', cells: Object.fromEntries(ACTIVITY_DAYS.map((d) => [d.key, 'Đón trẻ – Trò chuyện sáng – Ăn sáng'])) },
    { id: 's2', session: 'morning', time: '08:00–08:30', cells: Object.fromEntries(ACTIVITY_DAYS.map((d) => [d.key, 'Thể dục sáng – Vận động nhẹ – Thiền biết ơn'])) },
    {
      id: 's3',
      session: 'morning',
      time: isMountain ? '08:30–09:30' : '08:30–09:00',
      cells: isMountain
        ? {
            mon: 'Học tiền tiểu học cô Mưa (8h30–9h30)',
            tue: 'Làm quen với toán',
            wed: 'Học tiền tiểu học cô Mưa (8h30–9h30)',
            thu: 'Luyện viết',
            fri: 'Học tiền tiểu học cô Mưa (8h30–9h30)',
            sat: 'Luyện viết',
          }
        : Object.fromEntries(ACTIVITY_DAYS.map((d) => [d.key, `Hoạt động trọng tâm lớp ${className}`])),
    },
    { id: 's4', session: 'morning', time: isMountain ? '09:30–09:45' : '09:00–09:15', cells: Object.fromEntries(ACTIVITY_DAYS.map((d) => [d.key, 'Uống sữa – Vệ sinh'])) },
    {
      id: 's5',
      session: 'morning',
      time: isMountain ? '09:45–10:15' : '09:15–10:00',
      cells: {
        mon: 'Khám phá khoa học theo chủ đề',
        tue: 'Cảm thụ âm nhạc',
        wed: isMountain ? 'Ôn lại chữ cái & toán tư duy' : 'Đọc thẻ tiềm thức (Glenn Doman)',
        thu: 'Tạo hình / STEM sáng tạo',
        fri: 'Cảm thụ âm nhạc',
        sat: 'Phát triển ngôn ngữ – Sinh hoạt cuối tuần',
      },
    },
    { id: 's6', session: 'morning', time: '10:15–11:15', cells: Object.fromEntries(ACTIVITY_DAYS.map((d) => [d.key, 'Ăn trưa – Nghe nhạc chữa lành – Ngủ trưa'])) },
    { id: 's7', session: 'afternoon', time: '13:45–14:30', cells: Object.fromEntries(ACTIVITY_DAYS.map((d) => [d.key, 'Dậy – Vệ sinh – Ăn nhẹ'])) },
    { id: 's8', session: 'afternoon', time: '14:30–15:00', cells: Object.fromEntries(ACTIVITY_DAYS.map((d) => [d.key, 'Học tiếng Anh'])) },
    {
      id: 's9',
      session: 'afternoon',
      time: '15:00–15:30',
      cells: isMountain
        ? {
            mon: 'Học đánh vần',
            tue: 'Đọc truyện cảm xúc',
            wed: 'Học đánh vần',
            thu: 'Đọc truyện cảm xúc',
            fri: 'Học đánh vần',
            sat: 'Đọc truyện cảm xúc',
          }
        : {
            mon: 'Đọc thẻ tiềm thức (Glenn Doman)',
            tue: 'Đọc truyện cảm xúc',
            wed: 'Trò chơi vận động & giác quan',
            thu: 'Đọc truyện cảm xúc',
            fri: 'Ôn tập kỹ năng tuần',
            sat: 'Đọc truyện cảm xúc',
          },
    },
    { id: 's10', session: 'afternoon', time: '15:30–16:00', cells: Object.fromEntries(ACTIVITY_DAYS.map((d) => [d.key, 'Thiền biết ơn cơ thể mình'])) },
    { id: 's11', session: 'afternoon', time: '16:00–17:00', cells: Object.fromEntries(ACTIVITY_DAYS.map((d) => [d.key, 'Ăn xế – Dọn lớp – Chơi tự do'])) },
    { id: 's12', session: 'afternoon', time: '17:00–17:30', cells: Object.fromEntries(ACTIVITY_DAYS.map((d) => [d.key, 'Trả trẻ – Trao đổi phụ huynh'])) },
  ];
};

export default function KeHoachHoatDongPage() {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const fileRef = useRef(null);

  const [schedules, setSchedules] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {}
    return DEFAULT_ACTIVITY_SCHEDULES;
  });

  const [ageIdx, setAgeIdx] = useState(4); // Default Mountain (has real data)
  const [selectedId, setSelectedId] = useState(() => schedules[0]?.id || 'mountain-t12-w4');
  const [lockFixed, setLockFixed] = useState(true);
  const [highlightSubj, setHighlightSubj] = useState('all');
  const [editingCell, setEditingCell] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(schedules));
    } catch {}
  }, [schedules]);

  const classSchedules = useMemo(
    () => schedules.filter((s) => s.classIdx === ageIdx),
    [schedules, ageIdx]
  );

  const activeSchedule = useMemo(() => {
    return classSchedules.find((s) => s.id === selectedId) || classSchedules[0] || null;
  }, [classSchedules, selectedId]);

  const ageInfo = MAM_XANH_CLASSES[ageIdx] || MAM_XANH_CLASSES[4];

  const handleSelectAge = (idx) => {
    setAgeIdx(idx);
    const first = schedules.find((s) => s.classIdx === idx);
    if (first) setSelectedId(first.id);
  };

  const handleCreateStarter = () => {
    const newId = `starter-${ageIdx}-${Date.now()}`;
    const newItem = {
      id: newId,
      classIdx: ageIdx,
      className: ageInfo.name,
      teacher: isEn ? 'Class Teacher' : 'Giáo viên phụ trách',
      titleVi: `Khung tuần chuẩn · ${ageInfo.name}`,
      titleEn: `Standard Week · ${ageInfo.name}`,
      program: `CHƯƠNG TRÌNH HOẠT ĐỘNG TUẦN · ${ageInfo.name.toUpperCase()}`,
      theme: isEn ? 'Weekly Theme' : 'Chủ đề tuần',
      rows: buildStarterRows(ageInfo.short, ageIdx),
    };
    setSchedules((prev) => [newItem, ...prev]);
    setSelectedId(newId);
    setNotice({
      type: 'ok',
      text: isEn
        ? `Created weekly activity schedule for ${ageInfo.name} with the 4 fixed subjects.`
        : `Đã tạo khung lịch tuần cho ${ageInfo.name} và giữ nguyên 4 môn cố định.`,
    });
  };

  const handleSaveCell = (rowId, dayKey, value) => {
    if (!activeSchedule) return;
    setSchedules((prev) =>
      prev.map((sc) => {
        if (sc.id !== activeSchedule.id) return sc;
        return {
          ...sc,
          rows: sc.rows.map((r) => {
            if (r.id !== rowId) return r;
            return { ...r, cells: { ...r.cells, [dayKey]: value } };
          }),
        };
      })
    );
    setEditingCell(null);
  };

  const SIG_RGB = {
    music: 'E0F2FE',
    meditation: 'DCFCE7',
    flashcard: 'FEF3C7',
    story: 'FFE4E6',
  };

  const buildSheetForSchedule = (target) => {
    const morningRows = target.rows.filter((r) => r.session === 'morning');
    const afternoonRows = target.rows.filter((r) => r.session === 'afternoon');
    const aoa = [
      ['KẾ HOẠCH HOẠT ĐỘNG TUẦN · MẦM XANH PRESCHOOL', '', '', '', '', '', '', ''],
      ['', target.program, '', '', '', '', 'Lớp / Class:', target.className],
      ['', `CHỦ ĐỀ: ${target.theme}`, '', '', '', '', 'Giáo viên / Teachers:', target.teacher],
      ['Thời gian', '', ...ACTIVITY_DAYS.map((d) => d.vi)],
      ...morningRows.map((r, idx) => [
        idx === 0 ? 'Buổi sáng' : '',
        r.time,
        ...ACTIVITY_DAYS.map((d) => r.cells?.[d.key] || ''),
      ]),
      ...afternoonRows.map((r, idx) => [
        idx === 0 ? 'Buổi chiều' : '',
        r.time,
        ...ACTIVITY_DAYS.map((d) => r.cells?.[d.key] || ''),
      ]),
    ];
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    const merges = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 7 } },
      { s: { r: 1, c: 1 }, e: { r: 1, c: 5 } },
      { s: { r: 2, c: 1 }, e: { r: 2, c: 5 } },
      { s: { r: 3, c: 0 }, e: { r: 3, c: 1 } },
    ];
    if (morningRows.length > 1) {
      merges.push({ s: { r: 4, c: 0 }, e: { r: 4 + morningRows.length - 1, c: 0 } });
    }
    if (afternoonRows.length > 1) {
      const aStart = 4 + morningRows.length;
      merges.push({ s: { r: aStart, c: 0 }, e: { r: aStart + afternoonRows.length - 1, c: 0 } });
    }
    ws['!merges'] = merges;
    ws['!cols'] = [{ wch: 13 }, { wch: 15 }, ...ACTIVITY_DAYS.map(() => ({ wch: 28 }))];
    applyRowHeights(ws, aoa, 28);

    // Style rows 0..3
    for (let c = 0; c <= 7; c += 1) {
      setCellStyle(ws, 0, c, EXCEL_STYLES.titleBanner);
      setCellStyle(ws, 3, c, EXCEL_STYLES.tableHeader);
    }
    for (let r = 1; r <= 2; r += 1) {
      for (let c = 0; c <= 5; c += 1) setCellStyle(ws, r, c, EXCEL_STYLES.subBanner);
      setCellStyle(ws, r, 6, EXCEL_STYLES.metaLabel);
      setCellStyle(ws, r, 7, EXCEL_STYLES.metaValue);
    }
    // Style data rows
    for (let r = 4; r < aoa.length; r += 1) {
      setCellStyle(ws, r, 0, EXCEL_STYLES.sessionCol);
      setCellStyle(ws, r, 1, EXCEL_STYLES.timeCol);
      for (let c = 2; c <= 7; c += 1) {
        const val = aoa[r][c];
        const sig = matchSignatureSubject(val);
        if (sig && SIG_RGB[sig.id]) {
          setCellStyle(ws, r, c, makePastelCellStyle(SIG_RGB[sig.id], true, false));
        } else {
          setCellStyle(ws, r, c, r % 2 === 0 ? EXCEL_STYLES.cellDefault : EXCEL_STYLES.cellAlt);
        }
      }
    }
    return ws;
  };

  const handleExportExcel = () => {
    const target = activeSchedule || {
      className: ageInfo.name,
      teacher: 'Giáo viên phụ trách',
      program: `CHƯƠNG TRÌNH HỌC TUẦN · ${ageInfo.name.toUpperCase()}`,
      theme: 'Chủ đề tuần',
      rows: buildStarterRows(ageInfo.short, ageIdx),
    };
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, buildSheetForSchedule(target), 'KeHoachHoatDong');
    XLSX.writeFile(wb, `Mau-KeHoachHoatDong-${target.className}.xlsx`);
  };

  const build1SchoolSheet = (target) => {
    const header = ['Tiết', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ 7'];
    const aoa = [header];
    const merges = [];

    target.rows.forEach((r, idx) => {
      const vals = ACTIVITY_DAYS.map((d) => String(r.cells?.[d.key] || '').trim());
      aoa.push([idx + 1, ...vals]);

      let startCol = 0;
      while (startCol < vals.length) {
        let endCol = startCol;
        while (
          endCol + 1 < vals.length &&
          vals[startCol] !== '' &&
          vals[endCol + 1] === vals[startCol]
        ) {
          endCol += 1;
        }
        if (endCol > startCol) {
          merges.push({
            s: { r: idx + 1, c: startCol + 1 },
            e: { r: idx + 1, c: endCol + 1 },
          });
        }
        startCol = endCol + 1;
      }
    });

    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws['!merges'] = merges;
    ws['!cols'] = [{ wch: 8 }, ...ACTIVITY_DAYS.map(() => ({ wch: 30 }))];
    applyRowHeights(ws, aoa, 28);

    for (let c = 0; c <= 6; c += 1) {
      setCellStyle(ws, 0, c, EXCEL_STYLES.oneSchoolHeader);
    }
    for (let r = 1; r < aoa.length; r += 1) {
      setCellStyle(ws, r, 0, EXCEL_STYLES.timeCol);
      for (let c = 1; c <= 6; c += 1) {
        const val = aoa[r][c];
        const sig = matchSignatureSubject(val);
        if (sig && SIG_RGB[sig.id]) {
          setCellStyle(ws, r, c, makePastelCellStyle(SIG_RGB[sig.id], true, false));
        } else {
          setCellStyle(ws, r, c, r % 2 === 0 ? EXCEL_STYLES.cellDefault : EXCEL_STYLES.cellAlt);
        }
      }
    }
    return ws;
  };

  const handleExport1School = () => {
    const target = activeSchedule || {
      className: ageInfo.name,
      rows: buildStarterRows(ageInfo.short, ageIdx),
    };
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, build1SchoolSheet(target), 'Sheet1');
    XLSX.writeFile(wb, `ImportTKBMN-${target.className}.xlsx`);
    setNotice({
      type: 'ok',
      text: isEn
        ? `Exported 1School template "ImportTKBMN-${target.className}.xlsx".`
        : `Đã xuất file chuẩn 1School "ImportTKBMN-${target.className}.xlsx" (Sheet1 · Tiết 1–${target.rows.length}).`,
    });
  };

  const handleExport1SchoolAll = () => {
    const wb = XLSX.utils.book_new();
    MAM_XANH_CLASSES.forEach((cls, idx) => {
      const existing = schedules.find((s) => s.classIdx === idx);
      const target = existing || {
        className: cls.name,
        rows: buildStarterRows(cls.short, idx),
      };
      const sheetName = cls.short.replace(/[,/\\?*[\]:]/g, '').slice(0, 31);
      XLSX.utils.book_append_sheet(wb, build1SchoolSheet(target), sheetName);
    });
    XLSX.writeFile(wb, 'ImportTKBMN-5-Lop.xlsx');
    setNotice({
      type: 'ok',
      text: isEn
        ? 'Exported 1School ImportTKBMN workbook for all 5 classes (5 sheets).'
        : 'Đã xuất file chuẩn 1School (ImportTKBMN) gồm 5 sheet cho đủ 5 nhóm lớp.',
    });
  };
  const handleExportAllClasses = () => {
    const wb = XLSX.utils.book_new();
    MAM_XANH_CLASSES.forEach((cls, idx) => {
      const existing = schedules.find((s) => s.classIdx === idx);
      const target = existing || {
        className: cls.name,
        teacher: 'Giáo viên phụ trách',
        program: `CHƯƠNG TRÌNH HỌC TUẦN · ${cls.name.toUpperCase()}`,
        theme: 'Chủ đề tuần',
        rows: buildStarterRows(cls.short, idx),
      };
      const sheetName = cls.short.replace(/[,/\\?*[\]:]/g, '').slice(0, 31);
      XLSX.utils.book_append_sheet(wb, buildSheetForSchedule(target), sheetName);
    });
    XLSX.writeFile(wb, 'MamXanh-KeHoachHoatDong-5-Lop.xlsx');
    setNotice({
      type: 'ok',
      text: isEn
        ? 'Exported 5-sheet Excel workbook for all 5 class groups.'
        : 'Đã xuất file Excel gồm 5 sheet cho đủ 5 nhóm lớp (Dew, Leaf, Cloud, River, Mountain).',
    });
  };

  const handleUploadExcel = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: 'array' });
      const sheetName = wb.SheetNames[0];
      const ws = wb.Sheets[sheetName];
      const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });

      const program = String(aoa[1]?.[1] || sheetName).trim();
      const themeRaw = String(aoa[2]?.[1] || '').replace(/^CHỦ ĐỀ\s*:?\s*/i, '').trim();
      const clsRaw = String(aoa[1]?.[7] || ageInfo.name).trim();
      const teacher = String(aoa[2]?.[7] || '').trim();

      let detectedIdx = ageIdx;
      MAM_XANH_CLASSES.forEach((c, idx) => {
        if (clsRaw.toLowerCase().includes(c.short.toLowerCase())) detectedIdx = idx;
      });

      const parsedRows = [];
      const is1SchoolFormat = String(aoa[0]?.[0] || '').trim().toLowerCase() === 'tiết';
      if (is1SchoolFormat) {
        const merges = ws['!merges'] || [];
        aoa.forEach((r, idx) => {
          if (idx === 0) return;
          const tiet = String(r[0] || '').trim();
          if (!tiet) return;
          const cells = {};
          ACTIVITY_DAYS.forEach((d, dIdx) => {
            let val = String(r[dIdx + 1] || '').trim();
            if (!val) {
              const merged = merges.find(
                (m) => idx >= m.s.r && idx <= m.e.r && dIdx + 1 >= m.s.c && dIdx + 1 <= m.e.c
              );
              if (merged) val = String(aoa[merged.s.r]?.[merged.s.c] || '').trim();
            }
            if (val) cells[d.key] = val;
          });
          parsedRows.push({
            id: `1s-${idx}`,
            session: idx <= 7 ? 'morning' : 'afternoon',
            time: `Tiết ${tiet}`,
            cells,
          });
        });
      } else {
        let currentSession = 'morning';
        aoa.forEach((r, idx) => {
          const colA = String(r[0] || '').trim();
          const colB = String(r[1] || '').trim();
          if (/buổi sáng|morning/i.test(colA)) currentSession = 'morning';
          if (/buổi chiều|afternoon/i.test(colA)) currentSession = 'afternoon';
          if (!/\d{1,2}[:.]\d{2}/.test(colB)) return;
          const cells = {};
          ACTIVITY_DAYS.forEach((d, dIdx) => {
            const val = String(r[dIdx + 2] || '').trim();
            if (val) cells[d.key] = val;
          });
          parsedRows.push({
            id: `up-${idx}`,
            session: currentSession,
            time: colB,
            cells,
          });
        });
      }

      if (parsedRows.length === 0) {
        throw new Error(isEn ? 'No valid time-slot rows found.' : 'Không tìm thấy dòng khung giờ (cột B) hợp lệ trong file Excel.');
      }

      const newId = `upload-${Date.now()}`;
      const newSchedule = {
        id: newId,
        classIdx: detectedIdx,
        className: clsRaw || MAM_XANH_CLASSES[detectedIdx].name,
        teacher: teacher || 'Giáo viên phụ trách',
        titleVi: `${program} (${clsRaw || MAM_XANH_CLASSES[detectedIdx].short})`,
        titleEn: `${program} (${clsRaw || MAM_XANH_CLASSES[detectedIdx].short})`,
        program,
        theme: themeRaw || '—',
        rows: parsedRows,
      };
      setSchedules((prev) => [newSchedule, ...prev]);
      setAgeIdx(detectedIdx);
      setSelectedId(newId);
      setNotice({
        type: 'ok',
        text: isEn
          ? `Imported "${file.name}" (${parsedRows.length} time slots).`
          : `Đã nhập lịch từ "${file.name}" (${parsedRows.length} khung giờ).`,
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err?.message || (isEn ? 'Failed to read Excel file.' : 'Không đọc được file Excel.'),
      });
    }
  };

  const handleReset = () => {
    setSchedules(DEFAULT_ACTIVITY_SCHEDULES);
    setAgeIdx(4);
    setSelectedId(DEFAULT_ACTIVITY_SCHEDULES[0].id);
    setNotice({
      type: 'ok',
      text: isEn ? 'Restored default schedules.' : 'Đã khôi phục dữ liệu mẫu mặc định.',
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={isEn ? 'DAILY TIME-SLOT SCHEDULE · MON–SAT' : 'CHUYÊN MÔN · THỜI KHÓA BIỂU HOẠT ĐỘNG T2–T7'}
        title={isEn ? 'Weekly Activity Schedule (Mon–Sat)' : 'Kế hoạch hoạt động tuần (T2–T7)'}
        subtitle={
          isEn
            ? 'Full-day 07:00–17:30 timetable preserving Mầm Xanh signature subjects: Music Appreciation, Gratitude Meditation, Subconscious Flashcards & Emotional Storytelling.'
            : 'Thời khóa biểu cả ngày 07:00–17:30, giữ nguyên 4 môn đặc trưng: Cảm thụ âm nhạc, Thiền biết ơn, Đọc thẻ tiềm thức & Đọc truyện cảm xúc.'
        }
        actions={
          <>
            <button
              type="button"
              onClick={handleExportExcel}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              {isEn ? 'Download Template (.xlsx)' : 'Tải file mẫu (.xlsx)'}
            </button>
            <button
              type="button"
              onClick={handleExportAllClasses}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              {isEn ? 'Export All 5 Classes (.xlsx)' : 'Export 5 lớp (.xlsx)'}
            </button>
            <button
              type="button"
              onClick={handleExport1School}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              {isEn ? 'Export 1S (1 Class)' : 'Export 1S (1 lớp)'}
            </button>
            <button
              type="button"
              onClick={handleExport1SchoolAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              {isEn ? 'Export 1S (All 5 Classes)' : 'Export 1S (5 lớp)'}
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              {isEn ? 'Upload Excel' : 'Upload lịch (.xlsx)'}
            </button>
            <input ref={fileRef} type="file" accept=".xlsx,.xls" onChange={handleUploadExcel} className="hidden" />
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
          <button type="button" onClick={() => setNotice(null)} className="p-1 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 4 Signature Fixed Subjects */}
      <div className="rounded-3xl border border-emerald-100 bg-white/95 backdrop-blur p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-orange-600" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
              {isEn ? '4 Pinned Signature Subjects (Preserved)' : '4 Môn đặc trưng giữ nguyên cố định'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setLockFixed((v) => !v)}
            className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition cursor-pointer ${
              lockFixed
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-orange-50 border-orange-200 text-orange-700'
            }`}
          >
            {lockFixed ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            {lockFixed
              ? isEn ? 'Pinned & Locked' : 'Đang khóa giữ nguyên'
              : isEn ? 'Unlocked for editing' : 'Đang mở cho phép sửa'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {SIGNATURE_SUBJECTS.map((subj) => {
            const active = highlightSubj === subj.id;
            const notForMountain = ageIdx === 4 && subj.id === 'flashcard';
            return (
              <button
                key={subj.id}
                type="button"
                disabled={notForMountain}
                onClick={() => setHighlightSubj(active ? 'all' : subj.id)}
                className={`text-left rounded-2xl border px-3.5 py-2.5 transition ${subj.bg} ${subj.border} ${
                  notForMountain
                    ? 'opacity-45 cursor-not-allowed'
                    : active
                    ? 'ring-2 ring-emerald-500 shadow-sm cursor-pointer'
                    : 'hover:shadow-xs cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <b className={`text-xs font-extrabold ${subj.text} ${notForMountain ? 'line-through' : ''}`}>
                    {isEn ? subj.en : subj.vi}
                  </b>
                  {lockFixed && !notForMountain && <Lock className={`w-3.5 h-3.5 ${subj.text} opacity-70`} />}
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {notForMountain
                    ? isEn
                      ? 'Not applied for Mountain (Phonics instead)'
                      : 'Mountain không học (thay bằng Tiền tiểu học & Đánh vần)'
                    : active
                    ? isEn ? 'Highlighting · Click to show all' : 'Đang làm nổi bật · Bấm để hiện tất cả'
                    : isEn ? 'Click to highlight in timetable' : 'Bấm để làm nổi bật trên lịch'}
                </p>
              </button>
            );
          })}
        </div>

        {ageIdx === 4 && (
          <div className="rounded-2xl bg-orange-50/80 border border-orange-200 px-3.5 py-2 text-xs font-bold text-orange-900">
            {isEn
              ? 'Mountain Rule: Mon–Wed–Fri Morning (08:30–09:30) Pre-Primary with Ms Mưa · Afternoon Mon–Wed–Fri Phonics & Reading · No Subconscious Flashcards.'
              : 'Quy định riêng lớp Mountain: Sáng Thứ 2–4–6 (08:30–09:30) Học tiền tiểu học cô Mưa · Chiều Thứ 2–4–6 Học đánh vần · Không học thẻ tiềm thức.'}
          </div>
        )}
      </div>

      {/* 5 Class Selector + Week Selector */}
      <div className="no-print rounded-3xl border border-emerald-100 bg-white/95 backdrop-blur p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap gap-2">
          {MAM_XANH_CLASSES.map((c, idx) => {
            const active = idx === ageIdx;
            const count = schedules.filter((s) => s.classIdx === idx).length;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectAge(idx)}
                className={`px-3.5 py-2 rounded-2xl border text-left transition cursor-pointer ${
                  active
                    ? 'bg-emerald-700 border-emerald-700 text-white shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50/50'
                }`}
              >
                <span className="block text-xs font-extrabold">
                  {c.name} {count > 0 ? `(${count})` : ''}
                </span>
                <small className={`block text-[10px] ${active ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {isEn ? c.ageEn : c.age}
                </small>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
              <CalendarDays className="w-4 h-4" />
              {isEn ? 'Select week:' : 'Chọn tuần:'}
            </span>
            {classSchedules.length > 0 ? (
              <select
                value={activeSchedule?.id || ''}
                onChange={(e) => setSelectedId(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800"
              >
                {classSchedules.map((s) => (
                  <option key={s.id} value={s.id}>
                    {isEn ? s.titleEn : s.titleVi}
                  </option>
                ))}
              </select>
            ) : (
              <span className="text-xs text-slate-500">
                {isEn ? 'No schedule uploaded yet for this class.' : 'Chưa có lịch tuần cho nhóm lớp này.'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCreateStarter}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isEn ? 'Create Standard Week' : 'Tạo khung tuần chuẩn'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-orange-50 text-slate-600 hover:text-orange-700 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isEn ? 'Reset' : 'Mặc định'}
            </button>
          </div>
        </div>
      </div>

      {/* Timetable */}
      {activeSchedule ? (
        <div className="rounded-3xl border border-emerald-100 bg-white/95 backdrop-blur shadow-sm overflow-hidden">
          <div className="px-5 py-4 bg-gradient-to-r from-emerald-50/80 via-white to-orange-50/80 border-b border-emerald-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-orange-600">
                {isEn ? activeSchedule.programEn || activeSchedule.program : activeSchedule.program}
              </p>
              <h2 className="font-display text-lg font-extrabold text-slate-900">
                {isEn ? 'Theme:' : 'Chủ đề:'}{' '}
                {isEn ? activeSchedule.themeEn || activeSchedule.theme : activeSchedule.theme}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-3 py-1 rounded-full bg-emerald-700 text-white font-bold">
                {isEn ? 'Class:' : 'Lớp:'} {activeSchedule.className}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-800 font-bold">
                <UserCheck className="w-3.5 h-3.5" />
                {activeSchedule.teacher}
              </span>
            </div>
          </div>

          <div className="table-wrap overflow-x-auto">
            <table className="w-full min-w-[960px] border-collapse text-xs">
              <thead>
                <tr className="bg-emerald-50/80 text-slate-900 border-b border-emerald-100">
                  <th className="py-3 px-3 text-left font-extrabold w-32 border-r border-emerald-100">
                    {isEn ? 'Time' : 'Thời gian'}
                  </th>
                  {ACTIVITY_DAYS.map((d) => (
                    <th key={d.key} className="py-3 px-2.5 text-center font-extrabold border-r last:border-r-0 border-emerald-100">
                      {isEn ? d.en : d.vi}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeSchedule.rows.map((row, rIdx) => {
                  const prev = activeSchedule.rows[rIdx - 1];
                  const showSession = !prev || prev.session !== row.session;
                  return (
                    <ActivityRow
                      key={row.id}
                      row={row}
                      showSession={showSession}
                      isEn={isEn}
                      lockFixed={lockFixed}
                      highlightSubj={highlightSubj}
                      onEdit={(dayKey, text, isLocked) => {
                        if (isLocked) {
                          setNotice({
                            type: 'ok',
                            text: isEn
                              ? 'This cell is a pinned signature subject. Click "Pinned & Locked" above to unlock if you want to edit.'
                              : 'Đây là môn cố định được giữ nguyên. Bấm nút "Đang khóa giữ nguyên" ở trên nếu bạn muốn mở sửa.',
                          });
                          return;
                        }
                        setEditingCell({ rowId: row.id, time: row.time, dayKey, text });
                      }}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-emerald-200 bg-white/80 p-8 text-center space-y-3">
          <p className="text-sm font-bold text-slate-700">
            {isEn
              ? `No Mon–Sat activity schedule yet for ${ageInfo.name}.`
              : `Chưa có lịch hoạt động T2–T7 cho nhóm lớp ${ageInfo.name}.`}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={handleCreateStarter}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {isEn ? 'Create Standard Week (with 4 fixed subjects)' : 'Tạo khung tuần chuẩn (giữ nguyên 4 môn cố định)'}
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-600 text-white text-xs font-bold cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              {isEn ? 'Upload Excel (.xlsx)' : 'Upload file Excel (.xlsx)'}
            </button>
          </div>
        </div>
      )}

      {editingCell && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {isEn ? 'Edit Activity Slot' : 'Chỉnh sửa hoạt động'}
                </h3>
                <p className="text-xs text-slate-500">
                  {ACTIVITY_DAYS.find((d) => d.key === editingCell.dayKey)?.[isEn ? 'en' : 'vi']} · {editingCell.time}
                </p>
              </div>
              <button type="button" onClick={() => setEditingCell(null)} className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>
            <textarea
              rows={4}
              value={editingCell.text}
              onChange={(e) => setEditingCell((p) => ({ ...p, text: e.target.value }))}
              className="w-full rounded-2xl border border-slate-200 p-3 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingCell(null)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
              >
                {isEn ? 'Cancel' : 'Hủy'}
              </button>
              <button
                type="button"
                onClick={() => handleSaveCell(editingCell.rowId, editingCell.dayKey, editingCell.text)}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                {isEn ? 'Save' : 'Lưu'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ActivityRow({ row, showSession, isEn, lockFixed, highlightSubj, onEdit }) {
  return (
    <>
      {showSession && (
        <tr className="bg-sky-50/70 border-y border-sky-100">
          <td colSpan={7} className="py-1.5 px-3 text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            {row.session === 'morning'
              ? isEn ? 'Morning Session' : 'Buổi sáng'
              : isEn ? 'Afternoon Session' : 'Buổi chiều'}
          </td>
        </tr>
      )}
      <tr className="border-b border-slate-100 hover:bg-slate-50/40 transition">
        <td className="py-2.5 px-3 font-mono font-bold text-slate-700 bg-slate-50/60 border-r border-slate-100 whitespace-nowrap">
          {row.time}
        </td>
        {ACTIVITY_DAYS.map((d) => {
          const text = row.cells?.[d.key] || '';
          const displayText = isEn ? translateActivityToEn(text) : text;
          const sig = matchSignatureSubject(text);
          const isLocked = Boolean(sig && lockFixed);
          const dimmed = highlightSubj !== 'all' && sig?.id !== highlightSubj;

          return (
            <td
              key={d.key}
              onClick={() => onEdit(d.key, text, isLocked)}
              className={`p-1.5 border-r last:border-r-0 border-slate-100 align-top cursor-pointer transition ${
                dimmed ? 'opacity-25' : 'opacity-100'
              }`}
            >
              {sig ? (
                <div className={`rounded-xl border p-2 ${sig.bg} ${sig.border}`}>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md ${sig.badge}`}>
                      {isEn ? sig.en : sig.vi}
                    </span>
                    {isLocked && <Lock className={`w-3 h-3 ${sig.text} opacity-70 shrink-0`} />}
                  </div>
                  <p className={`text-[11px] font-semibold leading-snug ${sig.text}`}>{displayText}</p>
                </div>
              ) : (
                <div className="p-1.5 rounded-xl hover:bg-emerald-50/40 text-[11px] text-slate-700 leading-snug flex items-start justify-between gap-1 group">
                  <span>{displayText || '—'}</span>
                  <Edit3 className="w-3 h-3 text-slate-300 group-hover:text-emerald-600 shrink-0 mt-0.5" />
                </div>
              )}
            </td>
          );
        })}
      </tr>
    </>
  );
}
