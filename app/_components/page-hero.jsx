export function PageHero({ label, title, children, actions }) {
  return (
    <section className="bg-brand text-white">
      <div className="shell grid gap-10 pt-16 pb-20 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="mb-5 font-mono text-xs uppercase">/ {label}</p>
          <h1 className="text-5xl font-semibold tracking-tighter text-balance md:text-7xl">{title}</h1>
        </div>
        <div>
          <p className="max-w-lg text-lg">{children}</p>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
