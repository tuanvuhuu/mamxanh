export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <section className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-orange-50/60 p-6 sm:p-8 shadow-sm mb-6">
      {eyebrow && (
        <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600 mb-2">
          {eyebrow}
        </p>
      )}
      <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
        {title}
      </h1>
      {description && (
        <p className="mt-2.5 max-w-3xl text-slate-600 text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
      {actions && <div className="mt-5 flex flex-wrap gap-3">{actions}</div>}
    </section>
  );
}
