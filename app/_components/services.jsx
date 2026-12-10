import { Button } from "@astryxdesign/core/Button";
import { services } from "@/lib/content";
import { Section } from "./section";

export function ServiceGrid() {
  return (
    <ul className="grid border-t border-l border-ink md:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <li
          key={service.id}
          className="group flex min-h-64 flex-col justify-between gap-8 border-r border-b border-ink bg-white p-8 transition-colors hover:bg-brand hover:text-white"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-tight">{service.title}</h3>
            <p className="mt-3 text-ink/70 group-hover:text-white">{service.summary}</p>
          </div>
          <div className="dot-grid -mb-2 flex h-16 items-end justify-end">
            <service.icon aria-hidden className="size-10" strokeWidth={1.25} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export const Services = () => (
  <Section
    label="Expertise"
    title="End-to-end solutions for every business."
    action={<Button label="View all services" variant="primary" size="lg" href="/services" />}
  >
    <ServiceGrid />
  </Section>
);
