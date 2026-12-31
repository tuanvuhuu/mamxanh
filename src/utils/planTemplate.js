import {
  EXCEL_STYLES,
  XLSX,
  applyRowHeights,
  setCellStyle,
} from './excelStyler';
import { getYCText, pickAgeValue } from '../data/curriculumBridge';

const THU_COLS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];

/**
 * Tải file Excel template cho Kế hoạch năm (9 tháng) theo nhóm lớp đang chọn.
 */
export function downloadYearPlanTemplate(ageInfo, ageData) {
  const rows = (ageData?.plan || []).map((p) => ({
    Tháng: p.m,
    'Số tuần': p.tuan,
    'Chủ đề tháng': p.cd || '',
    'Sự kiện nổi bật': p.sk || '',
    'Mã YCCĐ trọng tâm': (p.yc || []).flat().join(', '),
  }));

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(rows);
  ws['!cols'] = [
    { wch: 10 },
    { wch: 10 },
    { wch: 32 },
    { wch: 38 },
    { wch: 36 },
  ];
  XLSX.utils.book_append_sheet(wb, ws, 'KeHoachNam');

  const guide = XLSX.utils.aoa_to_sheet([
    ['HƯỚNG DẪN NHẬP KẾ HOẠCH NĂM HỌC · MẦM XANH PRESCHOOL'],
    ['1. Giữ nguyên tên các cột ở dòng 1 (Tháng, Số tuần, Chủ đề tháng, Sự kiện nổi bật, Mã YCCĐ trọng tâm).'],
    ['2. Cột Tháng chỉ nhận các số: 9, 10, 11, 12, 1, 2, 3, 4, 5.'],
    ['3. Mã YCCĐ cách nhau bằng dấu phẩy (VD: TC 1.1, NT 2.1).'],
    ['4. Lưu file (.xlsx) rồi bấm nút "Upload kế hoạch" trên web để cập nhật cho lớp đang chọn.'],
  ]);
  guide['!cols'] = [{ wch: 85 }];
  XLSX.utils.book_append_sheet(wb, guide, 'HuongDan');

  XLSX.writeFile(wb, `Template-Ke-Hoach-Nam-${ageInfo.code}.xlsx`);
}

/**
 * Đọc file Excel/CSV Kế hoạch năm được upload lên.
 */
export async function parseYearPlanUpload(file) {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: 'array' });
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });

  const parsed = {};
  rows.forEach((r) => {
    const rawM = String(r['Tháng'] ?? r['Thang'] ?? r['month'] ?? '').replace(/[^\d]/g, '');
    const m = Number(rawM);
    if (![9, 10, 11, 12, 1, 2, 3, 4, 5].includes(m)) return;

    const tuan = Number(r['Số tuần'] ?? r['So tuan'] ?? 4) || 4;
    const cd = String(r['Chủ đề tháng'] ?? r['Chu de thang'] ?? '').trim();
    const sk = String(r['Sự kiện nổi bật'] ?? r['Su kien noi bat'] ?? '').trim();
    const ycStr = String(r['Mã YCCĐ trọng tâm'] ?? r['Ma YCCD'] ?? '').trim();
    const yc = ycStr
      ? [
          ycStr
            .split(/[,;\n]+/)
            .map((s) => s.trim())
            .filter(Boolean),
        ]
      : [];

    parsed[m] = { m, tuan, cd, sk, yc };
  });

  if (Object.keys(parsed).length === 0) {
    throw new Error('Không tìm thấy dữ liệu hợp lệ. Vui lòng dùng đúng file Template Kế hoạch năm.');
  }
  return parsed;
}

/**
 * Tải file Excel template cho Kế hoạch tuần đang xem.
 */
export function downloadWeekPlanTemplate({
  ageInfo,
  ageIdx,
  month,
  weekIdx,
  wk,
  monthObj,
  getVal,
}) {
  const dtText = getVal('dt', (wk.dt || []).map((x) => pickAgeValue(x, ageIdx)).join('\n'));
  const tdText = getVal('td', (monthObj.td || '').replace(/ ; /g, ' · '));

  const hhCols = [0, 1, 2, 3, 4].map((i) => {
    const h = wk.hh?.[i];
    const fallback = h
      ? `${pickAgeValue(h[2], ageIdx)}\nYCCĐ ${pickAgeValue(h[1], ageIdx)}: ${getYCText(
          pickAgeValue(h[1], ageIdx),
          ageIdx
        ).slice(0, 90)}`
      : '';
    return getVal(`hh-${i}`, fallback);
  });

  const oCols = [0, 1, 2, 3, 4].map((i) =>
    getVal(`o-${i}`, wk.o?.[i] ? pickAgeValue(wk.o[i], ageIdx).replace(/ ; /g, '\n') : '')
  );

  const gCols = [0, 1, 2, 3, 4].map((i) =>
    getVal(`g-${i}`, wk.g?.[i] ? pickAgeValue(wk.g[i], ageIdx) : '')
  );

  const cCols = [0, 1, 2, 3, 4].map((i) =>
    getVal(`c-${i}`, wk.c?.[i] ? pickAgeValue(wk.c[i], ageIdx) : '')
  );

  const aoa = [
    ['Hoạt động', ...THU_COLS],
    ['Đón trẻ, trò chuyện', dtText, '', '', '', ''],
    ['Thể dục sáng', tdText, '', '', '', ''],
    ['Hoạt động học', ...hhCols],
    ['Hoạt động ngoài trời', ...oCols],
    ['Hoạt động góc', ...gCols],
    ['Hoạt động chiều', ...cCols],
  ];

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws['!merges'] = [
    { s: { r: 1, c: 1 }, e: { r: 1, c: 5 } },
    { s: { r: 2, c: 1 }, e: { r: 2, c: 5 } },
  ];
  ws['!cols'] = [
    { wch: 24 },
    { wch: 32 },
    { wch: 32 },
    { wch: 32 },
    { wch: 32 },
    { wch: 32 },
  ];
  applyRowHeights(ws, aoa, 28);
  for (let c = 0; c <= 5; c += 1) setCellStyle(ws, 0, c, EXCEL_STYLES.tableHeader);
  for (let r = 1; r < aoa.length; r += 1) {
    setCellStyle(ws, r, 0, EXCEL_STYLES.timeCol);
    for (let c = 1; c <= 5; c += 1) {
      setCellStyle(ws, r, c, r % 2 === 1 ? EXCEL_STYLES.cellDefault : EXCEL_STYLES.cellAlt);
    }
  }
  XLSX.utils.book_append_sheet(wb, ws, `Tuan${weekIdx + 1}_Thang${month}`);
  XLSX.writeFile(wb, `Template-Ke-Hoach-Tuan${weekIdx + 1}-T${month}-${ageInfo.code}.xlsx`);
}

/**
 * Đọc file Excel/CSV Kế hoạch tuần được upload lên và trả về map slot -> nội dung.
 */
export async function parseWeekPlanUpload(file) {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: 'array' });
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const aoa = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });

  const updates = {};
  let matchedRows = 0;

  aoa.forEach((row) => {
    const label = String(row[0] || '').trim().toLowerCase();
    if (!label || label === 'hoạt động') return;

    const cells = [1, 2, 3, 4, 5].map((idx) => String(row[idx] ?? '').trim());

    if (label.includes('đón trẻ')) {
      updates.dt = cells.filter(Boolean).join('\n');
      matchedRows += 1;
    } else if (label.includes('thể dục')) {
      updates.td = cells.filter(Boolean).join(' · ');
      matchedRows += 1;
    } else if (label.includes('hoạt động học')) {
      cells.forEach((v, i) => {
        if (v) updates[`hh-${i}`] = v;
      });
      matchedRows += 1;
    } else if (label.includes('ngoài trời')) {
      cells.forEach((v, i) => {
        if (v) updates[`o-${i}`] = v;
      });
      matchedRows += 1;
    } else if (label.includes('góc')) {
      cells.forEach((v, i) => {
        if (v) updates[`g-${i}`] = v;
      });
      matchedRows += 1;
    } else if (label.includes('chiều')) {
      cells.forEach((v, i) => {
        if (v) updates[`c-${i}`] = v;
      });
      matchedRows += 1;
    }
  });

  if (matchedRows === 0) {
    throw new Error('Không đọc được dòng hoạt động hợp lệ. Vui lòng dùng đúng file Template Kế hoạch tuần.');
  }
  return updates;
}

/**
 * Xuất file Excel Kế hoạch tuần gồm 5 sheet cho cả 5 nhóm lớp (Dew, Leaf, Cloud, River, Mountain).
 */
export function downloadAllClassesWeekPlan(classes, getMonthDataFn, month, weekIdx, edits = {}) {
  const wb = XLSX.utils.book_new();
  classes.forEach((ageInfo, ageIdx) => {
    const mo = getMonthDataFn(ageIdx, month);
    const weeks = mo?.w || [];
    const safeW = weekIdx < weeks.length ? weekIdx : 0;
    const wk = weeks[safeW] || { t: '', dt: [], hh: [], o: [], g: [], c: [] };
    const weekKey = `${ageIdx}-${month}-${safeW}`;
    const getVal = (slot, fallback) => (`${weekKey}-${slot}` in edits ? edits[`${weekKey}-${slot}`] : fallback);

    const dtText = getVal('dt', (wk.dt || []).map((x) => pickAgeValue(x, ageIdx)).join(' · '));
    const tdText = getVal('td', pickAgeValue(wk.td, ageIdx) || 'Hít thở · Vươn tay · Cúi người · Bật tại chỗ');
    const hhTexts = [0, 1, 2, 3, 4].map((i) => {
      const h = wk.hh?.[i];
      const def = h ? `[${pickAgeValue(h[1], ageIdx)}] ${pickAgeValue(h[2], ageIdx)}` : '';
      return getVal(`hh-${i}`, def);
    });
    const outTexts = [0, 1, 2, 3, 4].map((i) =>
      getVal(`o-${i}`, wk.o?.[i] ? pickAgeValue(wk.o[i], ageIdx) : '')
    );
    const gocTexts = [0, 1, 2, 3, 4].map((i) =>
      getVal(`g-${i}`, wk.g?.[i] ? pickAgeValue(wk.g[i], ageIdx) : '')
    );
    const chieuTexts = [0, 1, 2, 3, 4].map((i) =>
      getVal(`c-${i}`, wk.c?.[i] ? pickAgeValue(wk.c[i], ageIdx) : '')
    );

    const aoa = [
      ['MẦM XANH PRESCHOOL – KẾ HOẠCH TUẦN', `Tháng ${month} · Tuần ${safeW + 1}`, `Lớp: ${ageInfo.name}`],
      ['Hoạt động', ...THU_COLS],
      ['Đón trẻ, trò chuyện', dtText, '', '', '', ''],
      ['Thể dục sáng', tdText, '', '', '', ''],
      ['Hoạt động học', ...hhTexts],
      ['Hoạt động ngoài trời', ...outTexts],
      ['Hoạt động góc', ...gocTexts],
      ['Hoạt động chiều', ...chieuTexts],
    ];
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws['!merges'] = [
      { s: { r: 2, c: 1 }, e: { r: 2, c: 5 } },
      { s: { r: 3, c: 1 }, e: { r: 3, c: 5 } },
    ];
    ws['!cols'] = [{ wch: 24 }, { wch: 28 }, { wch: 28 }, { wch: 28 }, { wch: 28 }, { wch: 28 }];
    applyRowHeights(ws, aoa, 28);
    for (let c = 0; c <= 5; c += 1) {
      setCellStyle(ws, 0, c, EXCEL_STYLES.subBanner);
      setCellStyle(ws, 1, c, EXCEL_STYLES.tableHeader);
    }
    for (let r = 2; r < aoa.length; r += 1) {
      setCellStyle(ws, r, 0, EXCEL_STYLES.timeCol);
      for (let c = 1; c <= 5; c += 1) {
        setCellStyle(ws, r, c, r % 2 === 0 ? EXCEL_STYLES.cellDefault : EXCEL_STYLES.cellAlt);
      }
    }
    const sheetName = (ageInfo.short || ageInfo.name).replace(/[,/\\?*[\]:]/g, '').slice(0, 31);
    XLSX.utils.book_append_sheet(wb, ws, sheetName);
  });
  XLSX.writeFile(wb, `MamXanh-KeHoachTuan-T${month}-Tuan${weekIdx + 1}-5-Lop.xlsx`);
}

function build1SchoolWeekSheet({ ageIdx, wk, getVal }) {
  const dtText = getVal('dt', (wk.dt || []).map((x) => pickAgeValue(x, ageIdx)).join(' · '));
  const tdText = getVal('td', pickAgeValue(wk.td, ageIdx) || 'Hít thở · Vươn tay · Cúi người · Bật tại chỗ');
  const hhRow = [
    ...[0, 1, 2, 3, 4].map((i) => {
      const h = wk.hh?.[i];
      const def = h ? `[${pickAgeValue(h[1], ageIdx)}] ${pickAgeValue(h[2], ageIdx)}` : '';
      return getVal(`hh-${i}`, def);
    }),
    '',
  ];
  const rowsData = [
    [dtText, dtText, dtText, dtText, dtText, ''],
    [tdText, tdText, tdText, tdText, tdText, ''],
    hhRow,
    [...[0, 1, 2, 3, 4].map((i) => getVal(`o-${i}`, wk.o?.[i] ? pickAgeValue(wk.o[i], ageIdx) : '')), ''],
    [...[0, 1, 2, 3, 4].map((i) => getVal(`g-${i}`, wk.g?.[i] ? pickAgeValue(wk.g[i], ageIdx) : '')), ''],
    [...[0, 1, 2, 3, 4].map((i) => getVal(`c-${i}`, wk.c?.[i] ? pickAgeValue(wk.c[i], ageIdx) : '')), ''],
  ];

  const aoa = [['Tiết', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ 7']];
  const merges = [];
  rowsData.forEach((vals, rIdx) => {
    aoa.push([rIdx + 1, ...vals]);
    if (vals[0] && vals.slice(0, 5).every((v) => v === vals[0])) {
      merges.push({ s: { r: rIdx + 1, c: 1 }, e: { r: rIdx + 1, c: 5 } });
    }
  });
  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws['!merges'] = merges;
  ws['!cols'] = [{ wch: 8 }, { wch: 30 }, { wch: 30 }, { wch: 30 }, { wch: 30 }, { wch: 30 }, { wch: 24 }];
  applyRowHeights(ws, aoa, 28);
  for (let c = 0; c <= 6; c += 1) setCellStyle(ws, 0, c, EXCEL_STYLES.oneSchoolHeader);
  for (let r = 1; r < aoa.length; r += 1) {
    setCellStyle(ws, r, 0, EXCEL_STYLES.timeCol);
    for (let c = 1; c <= 6; c += 1) {
      setCellStyle(ws, r, c, r % 2 === 1 ? EXCEL_STYLES.cellDefault : EXCEL_STYLES.cellAlt);
    }
  }
  return ws;
}

/**
 * Xuất file Excel chuẩn ImportTKBMN.xlsx của 1School (Sheet1: Tiết | Thứ hai .. Thứ 7).
 */
export function download1SchoolTKBMN({ ageInfo, ageIdx, wk, getVal }) {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, build1SchoolWeekSheet({ ageIdx, wk, getVal }), 'Sheet1');
  XLSX.writeFile(wb, `ImportTKBMN-${ageInfo.code}.xlsx`);
}

/**
 * Xuất file Excel chuẩn ImportTKBMN.xlsx của 1School gồm 5 sheet cho cả 5 nhóm lớp.
 */
export function downloadAllClasses1SchoolTKBMN(classes, getMonthDataFn, month, weekIdx, edits = {}) {
  const wb = XLSX.utils.book_new();
  classes.forEach((ageInfo, ageIdx) => {
    const mo = getMonthDataFn(ageIdx, month);
    const weeks = mo?.w || [];
    const safeW = weekIdx < weeks.length ? weekIdx : 0;
    const wk = weeks[safeW] || { t: '', dt: [], hh: [], o: [], g: [], c: [] };
    const weekKey = `${ageIdx}-${month}-${safeW}`;
    const getVal = (slot, fallback) => (`${weekKey}-${slot}` in edits ? edits[`${weekKey}-${slot}`] : fallback);
    const sheetName = (ageInfo.short || ageInfo.name).replace(/[,/\\?*[\]:]/g, '').slice(0, 31);
    XLSX.utils.book_append_sheet(wb, build1SchoolWeekSheet({ ageIdx, wk, getVal }), sheetName);
  });
  XLSX.writeFile(wb, `ImportTKBMN-T${month}-Tuan${weekIdx + 1}-5-Lop.xlsx`);
}
