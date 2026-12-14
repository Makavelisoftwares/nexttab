import Image from "next/image";
import { Award, Lightbulb, Target, Users } from "lucide-react";
import { PageHero } from "../_components/page-hero";
import { Section } from "../_components/section";
import { CTA } from "../_components/call-to-action";
import { Faq } from "./_components/faq";

const teamMembers = [
  { name: "Omar Maulid", role: "CEO & Founder", image: "/CEO-omar.jpeg", position: "object-top" },
  { name: "Hamisi Mwatondo", role: "Business Development Lead", image: "/hamisi-mwatondo.jpeg" },
  { name: "Liwa Watson", role: "CTO", image: "/profile3.jpg" },
  { name: "Sarah Joshua", role: "UX Designer", image: "/profile6.jpg" },
  { name: "Evans Muriungi", role: "Lead Developer", image: "/profile4.jpg" },
  { name: "Jembe Jembe", role: "MEL Lead", image: "/jembe-jembe.jpeg", position: "object-top" },
  { name: "Sharon Justine Nalubiri", role: "Data Scientist", image: "/sharon-justine-nalubiri.jpeg", position: "object-top" },
];

const values = [
  { icon: Users, title: "Collaboration", description: "Teamwork and open communication drive everything we do." },
  { icon: Lightbulb, title: "Innovation", description: "We constantly push the boundaries of what's possible in technology." },
  { icon: Target, title: "Client-centric", description: "Our clients' success is at the heart of every decision." },
  { icon: Award, title: "Excellence", description: "We strive for excellence in every project, every time." },
];

const story = [
  "Founded in 2021, NextTab was built on a simple belief: every business — from an early-stage startup to a large enterprise — deserves access to world-class software engineering. We started with a small team of developers and a clear focus on delivering real business value through technology.",
  "Today we serve a diverse range of clients: startups finding product-market fit, SMEs digitising their operations, commerce brands scaling their online presence, and enterprise organisations modernising legacy systems and infrastructure.",
  "Across every engagement, our commitment is the same — understand your business deeply, engineer the right solution, and ship it with quality. Our team of developers, architects, and strategists work as an extension of your team.",
];

export default function AboutPage() {
  return (
    <main>
      <PageHero label="Who we are" title="About NextTab.">
        A software engineering studio serving startups, SMEs, commerce brands, and enterprise
        organisations — built in Nairobi, trusted worldwide.
      </PageHero>

      <Section label="Our story" title="From a small team of builders to a full-service engineering studio.">
        <div className="grid gap-6 text-ink/70 md:grid-cols-3">
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section label="What we stand for" title="Our values.">
        <ul className="grid border-t border-l border-ink md:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <li key={value.title} className="border-r border-b border-ink bg-white p-8">
              <value.icon aria-hidden className="size-8 text-brand" strokeWidth={1.5} />
              <h3 className="mt-10 text-xl font-semibold">{value.title}</h3>
              <p className="mt-2 text-ink/70">{value.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="The team" title="Meet the people behind NextTab.">
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {teamMembers.map((member) => (
            <li key={member.name} className="border border-ink bg-white shadow-block">
              <div className="relative aspect-square border-b border-ink">
                <Image src={member.image} alt={member.name} fill sizes="(min-width: 768px) 25vw, 50vw" className={`object-cover ${member.position ?? ""}`} />
              </div>
              <div className="p-4">
                <p className="font-semibold">{member.name}</p>
                <p className="font-mono text-xs text-ink/60 uppercase">{member.role}</p>
              </div>
            </li>
          ))}
          <li className="flex flex-col justify-center border border-ink bg-brand p-6 text-white shadow-block">
            <p className="text-xl font-semibold">One team</p>
            <p className="mt-2">Engineering, design, data and business development under one roof.</p>
          </li>
        </ul>
      </Section>

      <Section label="FAQ" title="Frequently asked questions.">
        <Faq />
      </Section>

      <CTA title="Ready to innovate with us?" label="Start your project" />
    </main>
  );
}
