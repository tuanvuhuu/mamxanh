export function getKHN() {
  return window.KHN || { YC: { nt12: {}, nt: {}, mg: {} }, AGES: [] };
}

export function getKHTU() {
  return window.KHTU || {};
}

export function getKHTU_NT() {
  return window.KHTU_NT || { dew: {}, leaf: {} };
}

export function getMonthData(ageIdx, month) {
  const nt = getKHTU_NT();
  const mg = getKHTU();
  if (ageIdx === 0 && nt.dew?.[month]) return nt.dew[month];
  if (ageIdx === 1 && nt.leaf?.[month]) return nt.leaf[month];
  return mg[month] || { td: '', ph: [], w: [] };
}

export function pickAgeValue(val, ageIdx) {
  if (typeof val !== 'string') return val || '';
  const parts = val.split('|');
  if (parts.length === 3) {
    const idx = Math.max(0, Math.min(2, ageIdx - 2));
    return parts[idx];
  }
  return val;
}

export function getYCText(code, ageIdx) {
  const khn = getKHN();
  const map = ageIdx === 0 ? (khn.YC?.nt12 || khn.YC?.nt) : ageIdx === 1 ? khn.YC?.nt : khn.YC?.mg;
  return map?.[code] || khn.YC?.mg?.[code] || khn.YC?.nt?.[code] || '';
}
