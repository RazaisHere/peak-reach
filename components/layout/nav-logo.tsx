"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { LOGO_PATH } from "@/constants/brand";

interface NavLogoProps {
  compact?: boolean;
}

export function NavLogo({ compact = false }: NavLogoProps) {
  return (
    <Link
      href="/"
      className="group relative flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50 focus-visible:rounded-lg"
      aria-label="Peak Reach Digital — Home"
    >
      <motion.span
        animate={{ scale: compact ? 0.88 : 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative block leading-none"
      >
        <Image
          src={LOGO_PATH}
          alt="Peak Reach Digital"
          width={400}
          height={96}
          priority
          className="h-[4.5rem] w-auto max-w-[320px] object-contain object-left sm:h-[5.5rem] sm:max-w-[400px]"
          style={{
            filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.35))",
          }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-2 rounded-lg opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-50"
          style={{ background: "radial-gradient(circle, #B6FFA1, transparent 70%)" }}
        />
      </motion.span>
    </Link>
  );
}
