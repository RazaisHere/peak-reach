"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { NAV_CTA } from "@/constants/navigation";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { cn } from "@/lib/utils";

interface NavCtaButtonProps {
  className?: string;
  size?: "sm" | "md";
}

export function NavCtaButton({ className, size = "md" }: NavCtaButtonProps) {
  return (
    <MagneticButton>
      <Link
        href={NAV_CTA.href}
        className={cn(
          "nav-cta-btn group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-primary font-semibold text-white transition-all duration-300 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#090E24]",
          size === "sm" ? "px-4 py-2 text-sm" : "px-5 py-2.5 text-sm",
          className,
        )}
        style={{
          boxShadow: "0 10px 30px -10px rgba(255, 92, 0, 0.6), inset 0 1px 0 rgba(255,255,255,0.2)",
        }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(254,255,167,0.25), transparent 70%)",
          }}
        />
        <span className="relative transition-transform duration-300 group-hover:scale-[1.02]">
          {NAV_CTA.label}
        </span>
        <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -inset-1 rounded-full opacity-40 blur-xl"
          animate={{ opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ background: "radial-gradient(circle, #FF5C00, transparent 70%)" }}
        />
      </Link>
    </MagneticButton>
  );
}
