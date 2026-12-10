import Image from "next/image";
import Link from "next/link";
import { contact, navLinks, services } from "@/lib/content";

const columns = [
  {
    heading: "Services",
    links: services.map((s) => ({ label: s.title, href: "/services" })),
  },
  { heading: "Company", links: navLinks },
  {
    heading: "Connect",
    links: [
      { label: contact.email, href: `mailto:${contact.email}` },
      { label: contact.phone, href: contact.phoneHref },
      { label: contact.location, href: "/contact" },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="bg-brand text-white">
      <div className="shell pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-3">
          {columns.map((col) => (
            <div key={col.heading}>
              <p className="border-b border-white/50 pb-3 font-mono text-xs uppercase">/ {col.heading}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="font-mono text-sm uppercase hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Image
          src="/images/nexttab-logo-horizontal.svg"
          width={1352}
          height={298}
          alt=""
          className="mt-16 h-auto w-full brightness-0 invert"
        />

        <p className="mt-8 border-t border-white/50 pt-4 text-sm">
          &copy; {new Date().getFullYear()} NextTab Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
