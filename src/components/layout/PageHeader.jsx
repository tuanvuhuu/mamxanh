export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-emerald-100/90 bg-gradient-to-br from-emerald-50/80 via-white to-orange-50/70 p-6 sm:p-8 shadow-xs mb-6">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-emerald-100/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 right-24 w-32 h-32 rounded-full bg-orange-100/40"
      />
      {eyebrow && (
        <p className="relative text-xs font-extrabold uppercase tracking-widest text-orange-600 mb-2">
          {eyebrow}
        </p>
      )}
      <h1 className="relative text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
        {title}
      </h1>
      {description && (
        <p className="relative mt-2.5 max-w-3xl text-slate-600 text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
      {actions && <div className="relative mt-5 flex flex-wrap gap-3">{actions}</div>}
    </section>
  );
}
