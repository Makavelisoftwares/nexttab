import { services } from "@/lib/content";

// Decorative: the same service names are listed as real content below.
export const Ticker = () => {
  // Two identical halves so the -50% translate loops without a jump.
  const half = [...services, ...services];

  return (
    <div aria-hidden className="overflow-hidden bg-ink py-4 text-white">
      <div className="flex w-max motion-safe:animate-marquee">
        {[...half, ...half].map((service, i) => (
          <span key={i} className="mr-12 flex items-center gap-3 font-mono text-sm whitespace-nowrap uppercase">
            <span className="size-2 bg-brand" />
            {service.title}
          </span>
        ))}
      </div>
    </div>
  );
};
