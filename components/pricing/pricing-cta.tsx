"use client";

import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { CtaPanel } from "@/components/shared/cta-panel";
import { MagneticButton } from "@/components/shared/magnetic-button";

export function PricingCTA() {
  return (
    <CtaPanel id="pricing-cta">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-foreground/80">
        <Sparkles className="h-3.5 w-3.5 text-neon" />
        Ready to grow?
      </div>

      <h2 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[64px]">
        Ready to Take Your Business to the <span className="text-gradient">Next Level?</span>
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-lg text-foreground/75">
        Let&apos;s build a custom digital strategy that helps your business attract more customers,
        generate more leads, and accelerate long-term growth.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <MagneticButton>
          <Link href="/contact" className="btn-primary text-base">
            Book Free Strategy Call <ArrowRight className="h-4 w-4" />
          </Link>
        </MagneticButton>
        <Link href="/contact" className="btn-ghost hover:bg-white/5">
          Contact Our Team <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </CtaPanel>
  );
}
