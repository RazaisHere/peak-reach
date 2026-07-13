"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

import { NAV_ITEMS, NAV_SOCIAL, NAV_TAGLINE } from "@/constants/navigation";
import { NavCtaButton } from "@/components/layout/nav-cta-button";
import { NavLink } from "@/components/layout/nav-link";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const menuVariants = {
  hidden: { opacity: 0, y: "-100%" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE },
  },
  exit: {
    opacity: 0,
    y: "-8%",
    transition: { duration: 0.35, ease: EASE },
  },
};

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.12 },
  },
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={menuVariants}
          className="fixed inset-0 z-40 xl:hidden"
        >
          <motion.button
            type="button"
            aria-label="Close menu overlay"
            className="absolute inset-0 bg-[#090E24]/80 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <div className="relative flex h-full flex-col overflow-y-auto">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(182,255,161,0.12), transparent 60%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(255,92,0,0.10), transparent 60%)",
              }}
            />

            <div className="relative flex flex-1 flex-col px-6 pb-10 pt-28">
              <motion.nav
                variants={listVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-1"
              >
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.label}
                    href={item.href}
                    label={item.label}
                    mobile
                    onClick={onClose}
                  />
                ))}
              </motion.nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="mt-auto space-y-8 border-t border-white/10 pt-10"
              >
                <NavCtaButton className="w-full justify-center py-3.5 text-base" />

                <div>
                  <p className="text-sm text-foreground/55">{NAV_TAGLINE}</p>
                  <div className="mt-5 flex gap-3">
                    {NAV_SOCIAL.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-xs font-semibold text-foreground/70 transition-all duration-300 hover:border-neon/40 hover:text-neon hover:shadow-[0_0_16px_rgba(182,255,161,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50"
                      >
                        {social.initial}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
