"use client";

import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { CtaPanel } from "@/components/shared/cta-panel";
import { MagneticButton } from "@/components/shared/magnetic-button";

export function FaqCTA() {
  return (
    <CtaPanel id="faq-cta">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-foreground/80">
        <Sparkles className="h-3.5 w-3.5 text-neon" />
        We&apos;re here to help
      </div>

      <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
        Didn&apos;t Find the Answer <span className="text-gradient">You&apos;re Looking For?</span>
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-lg text-foreground/75">
        Our digital marketing specialists are ready to answer your questions, discuss your goals,
        and recommend the best strategy for your business.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <MagneticButton>
          <Link href="/contact" className="btn-primary text-base">
            Book Free Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </MagneticButton>
        <Link href="/contact" className="btn-ghost hover:bg-white/5">
          Contact Us <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </CtaPanel>
  );
}
