/**
 * Bộ 8 bảng màu pastel mềm mại, mỗi thẻ một sắc thái riêng hài hòa cho Mầm Xanh Preschool.
 */
export const PASTEL_THEMES = [
  {
    bg: 'from-emerald-50/85 via-white to-teal-50/45 border-emerald-100 hover:border-emerald-300',
    icon: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
    blob: 'bg-emerald-200/35',
  },
  {
    bg: 'from-orange-50/85 via-white to-amber-50/45 border-orange-100 hover:border-orange-300',
    icon: 'bg-orange-100/80 text-orange-700 border-orange-200',
    blob: 'bg-orange-200/35',
  },
  {
    bg: 'from-sky-50/85 via-white to-cyan-50/45 border-sky-100 hover:border-sky-300',
    icon: 'bg-sky-100/80 text-sky-700 border-sky-200',
    blob: 'bg-sky-200/35',
  },
  {
    bg: 'from-rose-50/80 via-white to-pink-50/40 border-rose-100 hover:border-rose-300',
    icon: 'bg-rose-100/80 text-rose-700 border-rose-200',
    blob: 'bg-rose-200/35',
  },
  {
    bg: 'from-violet-50/80 via-white to-purple-50/40 border-violet-100 hover:border-violet-300',
    icon: 'bg-violet-100/80 text-violet-700 border-violet-200',
    blob: 'bg-violet-200/35',
  },
  {
    bg: 'from-amber-50/85 via-white to-yellow-50/45 border-amber-100 hover:border-amber-300',
    icon: 'bg-amber-100/80 text-amber-800 border-amber-200',
    blob: 'bg-amber-200/35',
  },
  {
    bg: 'from-teal-50/85 via-white to-emerald-50/45 border-teal-100 hover:border-teal-300',
    icon: 'bg-teal-100/80 text-teal-800 border-teal-200',
    blob: 'bg-teal-200/35',
  },
  {
    bg: 'from-indigo-50/80 via-white to-sky-50/40 border-indigo-100 hover:border-indigo-300',
    icon: 'bg-indigo-100/80 text-indigo-700 border-indigo-200',
    blob: 'bg-indigo-200/35',
  },
];

export function getPastelTheme(index) {
  return PASTEL_THEMES[index % PASTEL_THEMES.length];
}
