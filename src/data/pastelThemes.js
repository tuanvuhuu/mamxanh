/**
 * Bộ 8 bảng màu pastel mềm mại rõ sắc thái, mỗi thẻ một màu riêng dịu mắt.
 */
export const PASTEL_THEMES = [
  {
    bg: 'from-emerald-100/90 via-emerald-50/95 to-teal-100/80 border-emerald-200 hover:border-emerald-400',
    icon: 'bg-emerald-200/70 text-emerald-900 border-emerald-300',
    pill: 'bg-emerald-200/70 text-emerald-900 border-emerald-300',
    blob: 'bg-emerald-300/35',
  },
  {
    bg: 'from-orange-100/90 via-orange-50/95 to-amber-100/80 border-orange-200 hover:border-orange-400',
    icon: 'bg-orange-200/70 text-orange-900 border-orange-300',
    pill: 'bg-orange-200/70 text-orange-900 border-orange-300',
    blob: 'bg-orange-300/35',
  },
  {
    bg: 'from-sky-100/90 via-sky-50/95 to-cyan-100/80 border-sky-200 hover:border-sky-400',
    icon: 'bg-sky-200/70 text-sky-900 border-sky-300',
    pill: 'bg-sky-200/70 text-sky-900 border-sky-300',
    blob: 'bg-sky-300/35',
  },
  {
    bg: 'from-rose-100/90 via-rose-50/95 to-pink-100/80 border-rose-200 hover:border-rose-400',
    icon: 'bg-rose-200/70 text-rose-900 border-rose-300',
    pill: 'bg-rose-200/70 text-rose-900 border-rose-300',
    blob: 'bg-rose-300/35',
  },
  {
    bg: 'from-violet-100/90 via-purple-50/95 to-fuchsia-100/75 border-violet-200 hover:border-violet-400',
    icon: 'bg-violet-200/70 text-violet-900 border-violet-300',
    pill: 'bg-violet-200/70 text-violet-900 border-violet-300',
    blob: 'bg-violet-300/35',
  },
  {
    bg: 'from-amber-100/90 via-yellow-50/95 to-amber-100/80 border-amber-200 hover:border-amber-400',
    icon: 'bg-amber-200/70 text-amber-900 border-amber-300',
    pill: 'bg-amber-200/70 text-amber-900 border-amber-300',
    blob: 'bg-amber-300/35',
  },
  {
    bg: 'from-teal-100/90 via-teal-50/95 to-cyan-100/80 border-teal-200 hover:border-teal-400',
    icon: 'bg-teal-200/70 text-teal-900 border-teal-300',
    pill: 'bg-teal-200/70 text-teal-900 border-teal-300',
    blob: 'bg-teal-300/35',
  },
  {
    bg: 'from-indigo-100/90 via-indigo-50/95 to-sky-100/80 border-indigo-200 hover:border-indigo-400',
    icon: 'bg-indigo-200/70 text-indigo-900 border-indigo-300',
    pill: 'bg-indigo-200/70 text-indigo-900 border-indigo-300',
    blob: 'bg-indigo-300/35',
  },
];

export function getPastelTheme(index) {
  return PASTEL_THEMES[index % PASTEL_THEMES.length];
}
