"use client";

import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { CtaPanel } from "@/components/shared/cta-panel";
import { MagneticButton } from "@/components/shared/magnetic-button";

export function BlogCTA() {
  return (
    <CtaPanel id="blog-cta">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-foreground/80">
        <Sparkles className="h-3.5 w-3.5 text-neon" />
        Turn insights into action
      </div>

      <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
        Ready to Grow Beyond <span className="text-gradient">What You Read?</span>
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-lg text-foreground/75">
        Reading great marketing advice is the first step. Let our experts help you implement proven
        strategies that deliver measurable business growth.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <MagneticButton>
          <Link href="/contact" className="btn-primary text-base">
            Book Free Strategy Call <ArrowRight className="h-4 w-4" />
          </Link>
        </MagneticButton>
        <Link href="/services" className="btn-ghost hover:bg-white/5">
          Explore Our Services <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </CtaPanel>
  );
}
