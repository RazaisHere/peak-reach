"use client";

import { motion } from "framer-motion";

interface HamburgerButtonProps {
  open: boolean;
  onClick: () => void;
}

const LINE =
  "absolute left-1/2 block h-[2px] w-5 -translate-x-1/2 rounded-full bg-foreground transition-colors";

export function HamburgerButton({ open, onClick }: HamburgerButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      whileTap={{ scale: 0.94 }}
      className="group relative grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50 xl:hidden"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(circle, rgba(182,255,161,0.15), transparent 70%)" }}
      />

      <span className="relative h-5 w-5" aria-hidden>
        <motion.span
          className={LINE}
          initial={false}
          animate={open ? { top: "50%", rotate: 45, y: "-50%" } : { top: 4, rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className={LINE}
          initial={false}
          animate={
            open
              ? { top: "50%", opacity: 0, scaleX: 0, y: "-50%" }
              : { top: "50%", opacity: 1, scaleX: 1, y: "-50%" }
          }
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className={LINE}
          initial={false}
          animate={open ? { top: "50%", rotate: -45, y: "-50%" } : { top: 16, rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </span>

      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl bg-highlight/10"
        initial={{ scale: 0, opacity: 0.5 }}
        whileTap={{ scale: 1.5, opacity: 0 }}
        transition={{ duration: 0.4 }}
      />
    </motion.button>
  );
}
