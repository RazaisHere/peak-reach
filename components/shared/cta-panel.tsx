"use client";

import type { ReactNode } from "react";

import { FadeUp } from "@/components/shared/section";
import { cn } from "@/lib/utils";

interface CtaPanelProps {
  id?: string;
  children: ReactNode;
  className?: string;
  maxWidth?: "6xl" | "7xl";
}

export function CtaPanel({ id, children, className, maxWidth = "6xl" }: CtaPanelProps) {
  return (
    <section id={id} className={cn("py-24", className)}>
      <div className={cn("mx-auto px-6", maxWidth === "7xl" ? "max-w-7xl" : "max-w-6xl")}>
        <div className="relative isolate overflow-hidden rounded-[32px] border border-white/10 bg-[#0B1230]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 100%, rgba(255,92,0,0.32), transparent 58%), radial-gradient(ellipse at 50% 0%, rgba(182,255,161,0.22), transparent 58%)",
            }}
          />
          <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-35" />
          <FadeUp>
            <div className="relative z-10 p-10 text-center lg:p-20">{children}</div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
