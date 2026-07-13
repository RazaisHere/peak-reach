"use client";

import { SERVICES_OVERVIEW } from "@/constants/services-page";
import { FadeUp, Section } from "@/components/shared/section";

export function ServicesOverview() {
  return (
    <Section
      eyebrow="Services Overview"
      title={
        <>
          Custom strategies. <span className="text-gradient">Measurable outcomes.</span>
        </>
      }
    >
      <FadeUp>
        <p className="max-w-3xl text-lg leading-relaxed text-foreground/70">{SERVICES_OVERVIEW}</p>
      </FadeUp>
    </Section>
  );
}
