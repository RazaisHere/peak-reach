"use client";

import { motion } from "framer-motion";

import { CONTACT_INFO } from "@/constants/contact";
import { FadeUp, Section } from "@/components/shared/section";

export function ContactInfo() {
  return (
    <Section
      id="contact-info"
      eyebrow="Contact Information"
      title={
        <>
          We&apos;re here to help. <span className="text-gradient">Reach out anytime.</span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CONTACT_INFO.map((card, i) => {
          const Wrapper = card.href ? "a" : "div";
          return (
            <FadeUp key={card.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                <Wrapper
                  {...(card.href ? { href: card.href } : {})}
                  className="surface-card group relative block h-full overflow-hidden rounded-2xl p-6"
                >
                  <div
                    className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                    style={{
                      background: `radial-gradient(closest-side, ${card.color}, transparent 70%)`,
                    }}
                  />
                  <div className="relative">
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4, repeat: Infinity, delay: i * 0.4 }}
                      whileHover={{ scale: 1.1, rotate: [0, -4, 4, 0] }}
                      className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5"
                    >
                      <card.icon className="h-5 w-5" style={{ color: card.color }} />
                    </motion.div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight">{card.title}</h3>
                    <div className="mt-2 space-y-1">
                      {card.lines.map((line) => (
                        <p
                          key={line}
                          className={`text-sm ${card.href ? "text-foreground/80 transition group-hover:text-neon" : "text-foreground/65"}`}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </Wrapper>
              </motion.div>
            </FadeUp>
          );
        })}
      </div>
    </Section>
  );
}
