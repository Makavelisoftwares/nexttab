"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { MobileNav } from "@astryxdesign/core/MobileNav";
import { navLinks, quoteFormUrl } from "@/lib/content";

const quoteLink = {
  label: "Get a quote",
  href: quoteFormUrl,
  target: "_blank",
  rel: "noopener noreferrer",
};

export const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = navLinks.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setIsMenuOpen(false)}
      aria-current={pathname === link.href ? "page" : undefined}
      className="font-mono text-sm uppercase underline-offset-8 hover:underline aria-[current=page]:underline"
    >
      {link.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 bg-brand text-white">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/nexttab-logo-horizontal.svg"
            width={145}
            height={32}
            alt="NextTab Solutions"
            className="brightness-0 invert"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links}
        </nav>

        <div className="hidden md:block">
          <Button variant="paper" {...quoteLink} />
        </div>

        <div className="md:hidden">
          <Button
            label="Open menu"
            variant="outline"
            isIconOnly
            icon={<Menu className="size-5" />}
            onClick={() => setIsMenuOpen(true)}
          />
        </div>
      </div>

      <MobileNav isOpen={isMenuOpen} onOpenChange={setIsMenuOpen} label="Main">
        <div className="flex flex-col gap-6 p-4 text-ink">
          {links}
          <Button variant="primary" {...quoteLink} />
        </div>
      </MobileNav>
    </header>
  );
};
