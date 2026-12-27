import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { NAV_MENU } from '../../data/menu';
import { getPastelTheme } from '../../data/pastelThemes';
import { useLang } from '../../data/i18n';

export default function QuanLyHubPage() {
  const { lang, t } = useLang();
  const ql = NAV_MENU.find((m) => m.id === 'quan-ly');
  const items = ql?.sub || [];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.qlEyebrow}
        title={t.qlTitle}
        description={t.qlDesc}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, idx) => {
          const Icon = Icons[item.icon] || Icons.FileText;
          const theme = getPastelTheme(idx);
          const inner = (
            <>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full ${theme.blob} transition-transform duration-300 group-hover:scale-125`}
              />
              <span
                className={`relative w-12 h-12 rounded-2xl border flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${theme.icon}`}
              >
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="relative text-lg font-extrabold text-slate-900 mt-2">
                {lang === 'en' ? item.labelEn || item.label : item.label}
              </h3>
              <p className="relative text-sm text-slate-600 leading-relaxed flex-1">
                {lang === 'en' ? item.descEn || item.desc : item.desc}
              </p>
              <span className="relative self-start inline-flex items-center gap-1.5 mt-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200 text-xs font-bold text-emerald-800 group-hover:bg-emerald-700 group-hover:text-white group-hover:border-emerald-700 transition">
                {t.openTool}
              </span>
            </>
          );
          const cls = `mx-soft-enter mx-soft-card group relative overflow-hidden rounded-3xl border bg-gradient-to-br p-5 shadow-xs flex flex-col gap-1.5 ${theme.bg}`;
          const style = { animationDelay: `${idx * 55}ms` };
          return item.to ? (
            <Link key={item.label} to={item.to} style={style} className={cls}>
              {inner}
            </Link>
          ) : (
            <a key={item.label} href={item.href} style={style} className={cls}>
              {inner}
            </a>
          );
        })}
      </div>
    </div>
  );
}
