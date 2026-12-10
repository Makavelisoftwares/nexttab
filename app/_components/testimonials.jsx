import { Section } from "./section";

const testimonials = [
  {
    name: "Mc Aveli",
    role: "CTO, Maisomo",
    quote: "NextTab's innovative solutions have revolutionised our operations. Their expertise and dedication are unmatched.",
  },
  {
    name: "Elijah Mwanzia",
    role: "Founder, Pydev",
    quote: "Working with NextTab was a game-changer for our startup. They delivered beyond our expectations.",
  },
  {
    name: "Stanley Dzombo",
    role: "Director of IT, Easeride",
    quote: "The team at NextTab consistently delivers high-quality, scalable solutions that drive our business forward.",
  },
];

export const Testimonials = () => (
  <Section label="Customers" title="Trusted by businesses across industries.">
    <div className="grid border-t border-l border-ink md:grid-cols-3">
      {testimonials.map((t, i) => (
        <figure
          key={t.name}
          className={`flex min-h-72 flex-col justify-between gap-10 border-r border-b border-ink p-8 ${
            i === 1 ? "bg-brand text-white" : "bg-white"
          }`}
        >
          <blockquote className="text-xl font-medium tracking-tight">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="font-mono text-sm uppercase">
            ■ {t.name}
            <br />
            {t.role}
          </figcaption>
        </figure>
      ))}
    </div>
  </Section>
);
