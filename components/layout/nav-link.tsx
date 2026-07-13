"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { useNavActive } from "@/hooks/use-nav-active";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  label: string;
  onClick?: () => void;
  mobile?: boolean;
}

export function NavLink({ href, label, onClick, mobile = false }: NavLinkProps) {
  const isActive = useNavActive(href);

  if (mobile) {
    return (
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        <Link
          href={href}
          onClick={onClick}
          className={cn(
            "nav-mobile-link group relative block py-3 text-2xl font-medium tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50 rounded-lg px-2",
            isActive ? "text-neon" : "text-foreground/85 hover:text-neon",
          )}
          aria-current={isActive ? "page" : undefined}
        >
          <span className="relative inline-block transition-transform duration-300 group-hover:scale-[1.02]">
            {label}
            <span
              className={cn(
                "absolute -bottom-1 left-0 h-px bg-gradient-to-r from-neon to-highlight transition-all duration-300 ease-out",
                isActive
                  ? "w-full opacity-100 shadow-[0_0_8px_#B6FFA1]"
                  : "w-0 opacity-0 group-hover:w-full group-hover:opacity-80",
              )}
            />
          </span>
        </Link>
      </motion.div>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "nav-desktop-link group relative px-3 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50 rounded-lg",
        isActive ? "text-neon" : "text-foreground/75 hover:text-neon",
      )}
      aria-current={isActive ? "page" : undefined}
    >
      <span className="relative inline-block transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
        {label}
        <span
          className={cn(
            "absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gradient-to-r from-transparent via-neon to-transparent transition-all duration-300 ease-out",
            isActive
              ? "w-full opacity-100 shadow-[0_0_10px_rgba(182,255,161,0.6)]"
              : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100",
          )}
        />
        {isActive && (
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-x-2 -inset-y-1 -z-10 rounded-lg opacity-30 blur-md"
            style={{ background: "radial-gradient(ellipse, #B6FFA1, transparent 70%)" }}
          />
        )}
      </span>
    </Link>
  );
}
