import { Button } from "@astryxdesign/core/Button";
import { PageHero } from "../_components/page-hero";
import { Section } from "../_components/section";
import { ServiceGrid } from "../_components/services";
import { CTA } from "../_components/call-to-action";
import { ServiceTabs } from "./_components/service-tabs";

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        label="What we build"
        title="Solutions engineered for your scale."
        actions={
          <>
            <Button label="Get a free consultation" variant="ink" size="lg" href="/contact" />
            <Button label="About NextTab" variant="outline" size="lg" href="/about" />
          </>
        }
      >
        Whether you're a startup finding product-market fit, an SME digitising operations, a commerce
        brand scaling online, or an enterprise modernising legacy systems — we build it.
      </PageHero>

      <Section label="Service catalogue" title="Six ways we help you ship.">
        <ServiceGrid />
      </Section>

      <Section label="Deep dive" title="Explore our services.">
        <ServiceTabs />
      </Section>

      <CTA title="Ready to scope your next project?" label="Get a free consultation" />
    </main>
  );
}
