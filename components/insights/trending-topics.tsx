"use client";

import { motion } from "framer-motion";

import { TRENDING_TOPICS } from "@/constants/insights";
import { FadeUp, Section } from "@/components/shared/section";

export function TrendingTopics() {
  const topics = [...TRENDING_TOPICS, ...TRENDING_TOPICS];

  return (
    <Section
      eyebrow="Trending Topics"
      title={
        <>
          What&apos;s shaping <span className="text-gradient">growth right now.</span>
        </>
      }
    >
      <FadeUp>
        <div
          className="overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="marquee flex w-max gap-4 py-2">
            {topics.map((topic, i) => (
              <motion.button
                key={`${topic.label}-${i}`}
                type="button"
                whileHover={{ y: -4, scale: 1.02 }}
                className="surface-card group flex shrink-0 items-center gap-3 rounded-2xl px-5 py-4"
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5"
                >
                  <topic.icon className="h-5 w-5" style={{ color: topic.color }} />
                </motion.div>
                <span className="whitespace-nowrap font-medium">{topic.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </FadeUp>
    </Section>
  );
}
