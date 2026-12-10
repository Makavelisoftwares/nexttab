import { Section } from "./section";

const steps = [
  {
    title: "We scope it",
    description:
      "We understand your business deeply before we write a line of code.",
  },
  {
    title: "We build it",
    description:
      "Agile delivery with flexibility, transparency, testing, and code reviews.",
  },
  {
    title: "We ship it",
    description:
      "Robust, secure, and scalable products, deployed to production.",
  },
];

const stack = [
  ["Stack", "Laravel ·Nestjs· Adonisjs · Spring Boot · Django · Chi"],
  ["Deploy", "Vercel · AWS · GCP"],
  ["Mobile", "React Native · Flutter"],
  ["Payments", "M-Pesa · Stripe"],
];

export const Process = () => (
  <Section
    label="Process"
    title="Enterprise-grade engineering, startup-friendly speed."
    intro="Whether you're launching an MVP, scaling an SME platform, or modernising enterprise infrastructure — we scope it, build it, and ship it."
  >
    <div className="grid gap-12 lg:grid-cols-2">
      <ol className="border-t border-ink">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-10 border-b border-ink py-7">
            <span className="font-mono text-sm whitespace-nowrap">
              ■ {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-ink/70">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="self-start border border-ink bg-white shadow-block">
        <p className="dot-grid border-b border-ink px-5 py-3 font-mono text-xs uppercase">
          nexttab.config
        </p>
        <dl className="p-5 font-mono text-sm">
          {stack.map(([label, value]) => (
            <div
              key={label}
              className="flex gap-4 border-b border-ink/15 py-4 last:border-0"
            >
              <dt className="w-24 shrink-0 text-ink/60 uppercase">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </Section>
);
