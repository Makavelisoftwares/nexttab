import { Button } from "@astryxdesign/core/Button";

export const HeroSection = () => {
  return (
    <section className="bg-brand text-white">
      <div className="shell pt-12 pb-20">
        <p className="font-mono text-xs uppercase">/ Enterprise · Startups · SMEs · Commerce</p>
        <h1 className="mt-6 max-w-5xl text-5xl font-semibold tracking-tighter text-balance md:text-7xl lg:text-8xl">
          Software engineering for businesses that mean business.
        </h1>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div className="font-mono text-sm lg:order-2">
            <p className="mb-3 font-sans text-lg">
              From fast-moving startups to established enterprises — NextTab delivers web, mobile,
              cloud, and commerce solutions tailored to your scale and industry.
            </p>
            <p className="w-fit bg-tint px-2 py-0.5 text-ink">- status: idea on a whiteboard</p>
            <p className="mt-1 w-fit bg-ink px-2 py-0.5">+ status: shipped to production</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button label="Start your project" variant="ink" size="lg" href="/contact" />
              <Button label="Explore services" variant="outline" size="lg" href="/services" />
            </div>
          </div>

          <p className="self-end font-mono text-sm uppercase lg:order-1">
            Built in Nairobi · Delivered worldwide
          </p>
        </div>
      </div>
    </section>
  );
};
