// The ruled "/ Label ■" header and heading block shared by every content section.
export function Section({ label, title, intro, action, children }) {
  return (
    <section className="shell py-20">
      <div className="flex items-center justify-between border-t border-ink pt-3 font-mono text-xs uppercase">
        <span>/ {label}</span>
        <span aria-hidden className="size-2 bg-brand" />
      </div>
      <div className="mt-10 mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
          {intro && <p className="mt-4 text-lg text-ink/70">{intro}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
