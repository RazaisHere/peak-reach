"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

import { PriceCounter } from "@/components/pricing/price-counter";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { FadeUp, Section } from "@/components/shared/section";
import { PRICING_PLANS } from "@/constants/pricing";
import { cn } from "@/lib/utils";

export function PricingCards() {
  return (
    <Section
      id="pricing-plans"
      eyebrow="Pricing Plans"
      title={
        <>
          Plans built for <span className="text-gradient">every stage of growth.</span>
        </>
      }
    >
      <div className="grid items-center gap-6 lg:grid-cols-3 lg:gap-8">
        {PRICING_PLANS.map((plan, i) => (
          <FadeUp key={plan.id} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: plan.popular ? -12 : -8, scale: plan.popular ? 1.02 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className={cn(
                "relative flex h-full flex-col overflow-hidden rounded-3xl",
                plan.popular ? "lg:-mt-4 lg:mb-4" : "",
              )}
            >
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="absolute -top-px left-1/2 z-20 -translate-x-1/2"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-b-xl bg-[#FF5C00] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(255,92,0,0.4)]">
                    <Sparkles className="h-3 w-3" />
                    Most Popular
                  </span>
                </motion.div>
              )}

              <div
                className={cn(
                  "surface-card relative flex h-full flex-col rounded-3xl p-8 transition-shadow duration-500",
                  plan.popular
                    ? "border border-[#FEFFA7]/30 shadow-[0_0_40px_rgba(254,255,167,0.12),0_0_80px_rgba(255,92,0,0.08)]"
                    : "group hover:shadow-[0_20px_60px_-20px_rgba(182,255,161,0.15)]",
                )}
                style={{
                  background: plan.popular
                    ? `linear-gradient(180deg, ${plan.gradient[0]} 0%, ${plan.gradient[1]} 100%)`
                    : undefined,
                }}
              >
                {plan.popular && (
                  <div
                    className="pointer-events-none absolute inset-0 rounded-3xl opacity-50"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(254,255,167,0.08) 0%, transparent 50%, rgba(255,92,0,0.08) 100%)",
                    }}
                  />
                )}

                <div className="relative">
                  <h3 className="text-lg font-semibold tracking-tight">{plan.name}</h3>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-display text-5xl font-bold tracking-tight">
                      <PriceCounter value={plan.price} />
                    </span>
                    <span className="text-sm text-foreground/50">/ {plan.period}</span>
                  </div>

                  <ul className="mt-8 flex-1 space-y-3">
                    {plan.features.map((feature, fi) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + fi * 0.05 }}
                        className="flex items-start gap-3 text-sm text-foreground/75"
                      >
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-neon/10">
                          <Check className="h-3 w-3 text-neon" strokeWidth={3} />
                        </span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-8 w-full">
                    <MagneticButton className="w-full">
                      <Link
                        href="/contact"
                        className={cn(
                          "flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold transition-all",
                          plan.popular
                            ? "bg-[#FF5C00] text-white hover:bg-[#FF5C00]/90 shadow-[0_8px_30px_rgba(255,92,0,0.35)]"
                            : "btn-primary w-full",
                        )}
                      >
                        Choose This Plan
                      </Link>
                    </MagneticButton>
                  </div>
                </div>

                <div
                  className="absolute bottom-0 left-0 h-px w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "var(--gradient-highlight)" }}
                />
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
