"use client";

import { useState } from "react";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { services } from "@/lib/content";

export function ServiceTabs() {
  const [active, setActive] = useState(services[0].id);
  const service = services.find((s) => s.id === active);

  return (
    <>
      <TabList value={active} onChange={setActive} hasDivider role="tablist">
        {services.map((s) => (
          <Tab key={s.id} value={s.id} label={s.title} panelId="service-panel" />
        ))}
      </TabList>

      <div
        id="service-panel"
        role="tabpanel"
        aria-label={service.title}
        className="mt-8 border border-ink bg-white p-8 shadow-block md:p-12"
      >
        <service.icon aria-hidden className="size-10 text-brand" strokeWidth={1.25} />
        <h3 className="mt-6 text-2xl font-semibold tracking-tight">{service.title}</h3>
        <p className="mt-4 max-w-3xl text-lg text-ink/70">{service.details}</p>
      </div>
    </>
  );
}
