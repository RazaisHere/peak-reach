"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

import { NAV_ITEMS } from "@/constants/navigation";
import { HamburgerButton } from "@/components/layout/hamburger-button";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavCtaButton } from "@/components/layout/nav-cta-button";
import { NavLink } from "@/components/layout/nav-link";
import { NavLogo } from "@/components/layout/nav-logo";
import { cn } from "@/lib/utils";

export function SiteNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4"
      >
        <motion.div
          animate={{
            paddingTop: scrolled ? 8 : 10,
            paddingBottom: scrolled ? 8 : 10,
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "mx-auto max-w-[1280px] rounded-2xl border px-4 transition-all duration-300 sm:px-5 lg:px-6",
            scrolled
              ? "border-white/[0.08] bg-[rgba(19,27,61,0.75)] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.04)_inset] backdrop-blur-2xl"
              : "border-transparent bg-transparent shadow-none backdrop-blur-none",
          )}
        >
          <div className="relative flex min-h-[4.5rem] items-center justify-between gap-3 sm:min-h-[5.5rem] sm:gap-4">
            {/* Logo */}
            <div className="relative z-10 shrink-0">
              <NavLogo compact={scrolled} />
            </div>

            {/* Desktop navigation — absolutely centered so logo size won't shift links */}
            <nav
              className="pointer-events-none absolute inset-x-0 hidden items-center justify-center xl:flex"
              aria-label="Main navigation"
            >
              <div className="pointer-events-auto flex items-center gap-0.5">
                {NAV_ITEMS.map((item) => (
                  <NavLink key={item.label} href={item.href} label={item.label} />
                ))}
              </div>
            </nav>

            {/* Desktop CTA + mobile hamburger */}
            <div className="relative z-10 flex shrink-0 items-center justify-end gap-3">
              <div className="hidden xl:block">
                <NavCtaButton size="sm" />
              </div>
              <HamburgerButton open={menuOpen} onClick={() => setMenuOpen((v) => !v)} />
            </div>
          </div>
        </motion.div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
