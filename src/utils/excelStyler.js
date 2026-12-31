import XLSX from 'xlsx-js-style';

const BORDER_THIN = {
  top: { style: 'thin', color: { rgb: 'CBD5E1' } },
  bottom: { style: 'thin', color: { rgb: 'CBD5E1' } },
  left: { style: 'thin', color: { rgb: 'CBD5E1' } },
  right: { style: 'thin', color: { rgb: 'CBD5E1' } },
};

export const EXCEL_STYLES = {
  titleBanner: {
    font: { name: 'Arial', sz: 14, bold: true, color: { rgb: 'FFFFFF' } },
    fill: { fgColor: { rgb: '15803D' } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
  subBanner: {
    font: { name: 'Arial', sz: 11, bold: true, color: { rgb: '1E293B' } },
    fill: { fgColor: { rgb: 'ECFDF5' } },
    alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
  metaLabel: {
    font: { name: 'Arial', sz: 10, bold: true, color: { rgb: '9A3412' } },
    fill: { fgColor: { rgb: 'FFF7ED' } },
    alignment: { horizontal: 'right', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
  metaValue: {
    font: { name: 'Arial', sz: 10, bold: true, color: { rgb: '0F172A' } },
    fill: { fgColor: { rgb: 'FFF7ED' } },
    alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
  tableHeader: {
    font: { name: 'Arial', sz: 11, bold: true, color: { rgb: 'FFFFFF' } },
    fill: { fgColor: { rgb: '15803D' } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
  oneSchoolHeader: {
    font: { name: 'Arial', sz: 11, bold: true, color: { rgb: '0F172A' } },
    fill: { fgColor: { rgb: 'FEF08A' } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
  sessionCol: {
    font: { name: 'Arial', sz: 10, bold: true, color: { rgb: '0369A1' } },
    fill: { fgColor: { rgb: 'E0F2FE' } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
  timeCol: {
    font: { name: 'Arial', sz: 10, bold: true, color: { rgb: '1E293B' } },
    fill: { fgColor: { rgb: 'F8FAFC' } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
  cellDefault: {
    font: { name: 'Arial', sz: 10, color: { rgb: '1E293B' } },
    fill: { fgColor: { rgb: 'FFFFFF' } },
    alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
  cellAlt: {
    font: { name: 'Arial', sz: 10, color: { rgb: '1E293B' } },
    fill: { fgColor: { rgb: 'F8FAFC' } },
    alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
  cellCenter: {
    font: { name: 'Arial', sz: 10, color: { rgb: '1E293B' } },
    fill: { fgColor: { rgb: 'FFFFFF' } },
    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  },
};

export function makePastelCellStyle(rgbHex, bold = false, center = false) {
  return {
    font: { name: 'Arial', sz: 10, bold, color: { rgb: '0F172A' } },
    fill: { fgColor: { rgb: rgbHex.replace('#', '') } },
    alignment: { horizontal: center ? 'center' : 'left', vertical: 'center', wrapText: true },
    border: BORDER_THIN,
  };
}

export function applyRowHeights(ws, aoa, minH = 24) {
  ws['!rows'] = aoa.map((row, idx) => {
    const maxLines = row.reduce((mx, cell) => {
      const s = String(cell ?? '');
      const lineBreaks = s.split('\n').length;
      const wrapped = Math.ceil(s.length / 26);
      return Math.max(mx, lineBreaks, wrapped);
    }, 1);
    const base = idx === 0 ? 30 : minH;
    return { hpt: Math.max(base, maxLines * 15 + 8) };
  });
}

export function setCellStyle(ws, r, c, style) {
  const addr = XLSX.utils.encode_cell({ r, c });
  if (!ws[addr]) ws[addr] = { t: 's', v: '' };
  ws[addr].s = style;
}

export { XLSX };
