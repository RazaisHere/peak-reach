"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

import { SOCIAL_PLATFORMS } from "@/constants/contact";
import { FadeUp, Section } from "@/components/shared/section";

export function ConnectSocial() {
  return (
    <Section
      eyebrow="Connect With Us"
      title={
        <>
          Follow our journey. <span className="text-gradient">Join the conversation.</span>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {SOCIAL_PLATFORMS.map((platform, i) => (
          <FadeUp key={platform.name} delay={i * 0.05}>
            <motion.a
              href={platform.href}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative block overflow-hidden rounded-2xl p-5"
              aria-label={`Follow us on ${platform.name}`}
            >
              <div
                className="absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
                style={{
                  background: `radial-gradient(closest-side, ${platform.color}, transparent 70%)`,
                }}
              />
              <div className="relative">
                <div
                  className="grid h-12 w-12 place-items-center rounded-xl text-sm font-bold"
                  style={{
                    background: `${platform.color}22`,
                    color: platform.color,
                  }}
                >
                  {platform.initial}
                </div>
                <h3 className="mt-4 font-semibold tracking-tight">{platform.name}</h3>
                <p className="mt-1 text-xs text-foreground/55">{platform.handle}</p>
                <ExternalLink className="mt-4 h-4 w-4 text-foreground/30 transition group-hover:text-neon" />
              </div>
            </motion.a>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
