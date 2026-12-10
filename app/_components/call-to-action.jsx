import { Button } from "@astryxdesign/core/Button";
import { quoteFormUrl } from "@/lib/content";

export const CTA = ({ title = "Tell us what you need to build.", label = "Request a quotation" }) => (
  <section className="bg-brand text-white">
    <div className="shell">
      <div className="border-b border-white/50 py-20">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance md:text-5xl">{title}</h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button label={label} variant="ink" size="lg" href={quoteFormUrl} target="_blank" rel="noopener noreferrer" />
          <Button label="Contact our team" variant="outline" size="lg" href="/contact" />
        </div>
      </div>
    </div>
  </section>
);
