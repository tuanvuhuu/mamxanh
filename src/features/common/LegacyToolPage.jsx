import { useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ExternalLink, Printer } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import { NAV_MENU } from '../../data/menu';
import { useLang } from '../../data/i18n';

export default function LegacyToolPage() {
  const { slug } = useParams();
  const { lang } = useLang();
  const iframeRef = useRef(null);
  const [height, setHeight] = useState(920);

  const tool = useMemo(() => {
    for (const group of NAV_MENU) {
      if (!group.sub) continue;
      const found = group.sub.find((s) => s.to === `/cong-cu/${slug}`);
      if (found)
        return {
          ...found,
          groupLabel: lang === 'en' ? group.labelEn || group.label : group.label,
        };
    }
    return {
      label: 'Công cụ nội bộ Mầm Xanh',
      labelEn: 'Mam Xanh Internal Tool',
      desc: 'Tài liệu và công cụ sử dụng nội bộ Mầm Xanh Preschool.',
      descEn: 'Internal document and tool for Mam Xanh Preschool.',
      groupLabel: lang === 'en' ? 'Toolkits' : 'Kho công cụ',
    };
  }, [slug, lang]);

  const src = `/${slug}.html`;

  const handleLoad = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) return;

      // Ẩn thanh điều hướng cũ bên trong file HTML tĩnh để dùng chung AppLayout React
      const style = doc.createElement('style');
      style.textContent = `
        header, nav, .topbar, .nav, .hdr, .site-header, .site-footer, footer, .back-home, .back, .btn-back, a[href="index.html"], a[href="/"] {
          display: none !important;
        }
        body {
          background: transparent !important;
          padding-top: 8px !important;
        }
      `;
      doc.head?.appendChild(style);

      const updateH = () => {
        const h = Math.max(
          760,
          doc.documentElement?.scrollHeight || 0,
          doc.body?.scrollHeight || 0
        );
        setHeight(h + 24);
      };
      updateH();
      window.setTimeout(updateH, 350);
    } catch {}
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow={`${tool.groupLabel} · Mầm Xanh Preschool`}
        title={lang === 'en' ? tool.labelEn || tool.label : tool.label}
        description={lang === 'en' ? tool.descEn || tool.desc : tool.desc}
        actions={
          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                try {
                  iframeRef.current?.contentWindow?.print();
                } catch {
                  window.print();
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold cursor-pointer transition"
            >
              <Printer className="w-4 h-4" />
              {lang === 'en' ? 'Print / PDF' : 'In / Xuất PDF'}
            </button>
            <a
              href={src}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold transition"
            >
              <ExternalLink className="w-4 h-4" />
              {lang === 'en' ? 'Open full page' : 'Mở toàn trang'}
            </a>
          </div>
        }
      />

      <div className="rounded-3xl border border-emerald-100 bg-white/95 p-2 sm:p-4 shadow-xs overflow-hidden">
        <iframe
          ref={iframeRef}
          src={src}
          title={tool.label}
          onLoad={handleLoad}
          style={{ height: `${height}px` }}
          className="w-full border-0 rounded-2xl bg-transparent"
        />
      </div>
    </div>
  );
}
