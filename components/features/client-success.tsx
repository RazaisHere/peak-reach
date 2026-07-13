"use client";

import { motion } from "framer-motion";

import { CardImage } from "@/components/shared/card-image";
import { FEATURES_CASE_STUDIES } from "@/constants/features-page";
import { PLACEHOLDER_IMAGES } from "@/constants/placeholders";
import { Counter } from "@/components/shared/counter";
import { FadeUp, Section } from "@/components/shared/section";

const CASE_IMAGES = [
  PLACEHOLDER_IMAGES.growth,
  PLACEHOLDER_IMAGES.team,
  PLACEHOLDER_IMAGES.ecommerce,
];

export function ClientSuccess() {
  return (
    <Section
      eyebrow="Client Success"
      title={
        <>
          Real results. <span className="text-gradient">Real businesses.</span>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {FEATURES_CASE_STUDIES.map((story, i) => (
          <FadeUp key={story.industry} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group h-full overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[16/8] overflow-hidden">
                <CardImage
                  src={CASE_IMAGES[i] ?? PLACEHOLDER_IMAGES.growth}
                  alt={story.industry}
                  className="absolute inset-0"
                />
                <span className="absolute top-4 left-4 z-10 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-widest backdrop-blur">
                  {story.industry}
                </span>
              </div>
              <div className="p-6">
                <div className="text-xs uppercase tracking-widest text-neon">Challenge</div>
                <p className="mt-2 text-sm text-foreground/70">{story.challenge}</p>
                <div className="mt-4 text-xs uppercase tracking-widest text-neon">Solution</div>
                <p className="mt-2 text-sm text-foreground/70">{story.solution}</p>
                <div className="mt-6 border-t border-white/5 pt-5">
                  <div className="text-3xl font-semibold tracking-tight text-gradient">
                    +<Counter to={story.n} />
                    {story.suffix}
                  </div>
                  <div className="mt-1 text-sm text-foreground/55">{story.metricLabel}</div>
                </div>
              </div>
              <div
                className="h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "var(--gradient-highlight)" }}
              />
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
