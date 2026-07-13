"use client";

import { AtSign, Link2, Mail, Rss, Send } from "lucide-react";
import type { FormEvent } from "react";

import { FOOTER_COLUMNS, FOOTER_LEGAL_LINKS } from "@/constants/footer";

const SOCIAL_ICONS = [AtSign, Link2, Send, Rss] as const;

export function Footer() {
  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <footer className="border-t border-white/5 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ background: "var(--gradient-highlight)" }}
                />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                Peak Reach<span className="text-neon">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm text-foreground/60">
              The growth partner for ambitious brands. Building compounding marketing systems since
              2016.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_ICONS.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-foreground/70 transition hover:border-white/20 hover:text-neon"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {FOOTER_COLUMNS.map((c) => (
            <div key={c.title}>
              <div className="text-sm font-semibold">{c.title}</div>
              <ul className="mt-4 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-foreground/60 transition hover:text-neon">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <div className="text-sm font-semibold">Newsletter</div>
            <p className="mt-4 text-sm text-foreground/60">
              Monthly playbooks from our growth team. Zero fluff.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-foreground/40"
                  aria-hidden
                />
                <input
                  type="email"
                  placeholder="you@company.com"
                  aria-label="Email address"
                  className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pr-3 pl-9 text-sm outline-none placeholder:text-foreground/40 focus:border-neon/40"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:brightness-110"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-8 text-xs text-foreground/50 sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Peak Reach Digital. All rights reserved.</div>
          <div className="flex gap-6">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <a key={link} href="#" className="hover:text-neon">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
