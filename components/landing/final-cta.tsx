"use client";

import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import Link from "next/link";

import { CtaPanel } from "@/components/shared/cta-panel";
import { MagneticButton } from "@/components/shared/magnetic-button";

export function FinalCTA() {
  return (
    <CtaPanel id="cta">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-foreground/80">
        <Sparkles className="h-3.5 w-3.5 text-neon" />
        Free · 30-minute strategy call
      </div>

      <h2 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[72px]">
        Ready to <span className="text-gradient">Scale Your Business?</span>
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-lg text-foreground/75">
        Book your free digital growth consultation today. Walk away with a diagnosis, quick wins,
        and a compounding roadmap — even if we don&apos;t work together.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <MagneticButton>
          <Link href="/contact" className="btn-primary text-base">
            Let&apos;s Grow Together <ArrowRight className="h-4 w-4" />
          </Link>
        </MagneticButton>
        <Link href="/services" className="btn-ghost hover:bg-white/5">
          Explore Services <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-foreground/50">
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5 text-neon" /> No obligation
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5 text-neon" /> Senior strategist only
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5 text-neon" /> Response in under 24h
        </span>
      </div>
    </CtaPanel>
  );
}
