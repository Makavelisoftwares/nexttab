import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/lib/content";
import { PageHero } from "../_components/page-hero";
import { Section } from "../_components/section";
import { ContactForm } from "./_components/contact-form";

const contactInfo = [
  { icon: Mail, title: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, title: "Phone", value: contact.phone, href: contact.phoneHref },
  { icon: MapPin, title: "Office", value: contact.location },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero label="Reach out" title="Let's build something together.">
        Whether you're a startup founder, an SME owner, a commerce operator, or an enterprise CTO —
        we're ready to scope your next project and get it built.
      </PageHero>

      <Section label="Send a message" title="Tell us about your project.">
        <ul className="mb-12 grid border-t border-l border-ink md:grid-cols-3">
          {contactInfo.map((item) => (
            <li key={item.title} className="border-r border-b border-ink bg-white p-6">
              <item.icon aria-hidden className="size-6 text-brand" strokeWidth={1.5} />
              <p className="mt-6 font-mono text-xs text-ink/60 uppercase">{item.title}</p>
              {item.href ? (
                <a href={item.href} className="font-medium hover:text-brand">{item.value}</a>
              ) : (
                <p className="font-medium">{item.value}</p>
              )}
            </li>
          ))}
        </ul>

        <div className="grid gap-12 lg:grid-cols-2">
          <ContactForm />
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31822.188466131308!2d36.8219463!3d-1.2920659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d43a1b46e1%3A0x7fb8a5f8bbd3ad11!2sNairobi!5e0!3m2!1sen!2ske!4v1631531756798!5m2!1sen!2ske"
            className="h-full min-h-80 w-full border border-ink"
            width="100%"
            height="100%"
            allowFullScreen
            loading="lazy"
            title="NextTab Office Location"
          />
        </div>
      </Section>
    </main>
  );
}
