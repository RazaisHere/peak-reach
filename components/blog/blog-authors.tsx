"use client";

import { motion } from "framer-motion";
import { Link2 } from "lucide-react";

import { BLOG_AUTHORS } from "@/constants/blog";
import { FadeUp, Section } from "@/components/shared/section";

export function BlogAuthors() {
  return (
    <Section
      eyebrow="Our Writers"
      title={
        <>
          Meet the <span className="text-gradient">content team.</span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {BLOG_AUTHORS.map((author, i) => (
          <FadeUp key={author.name} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative overflow-hidden rounded-2xl p-6 text-center"
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, rgba(182,255,161,0.08), transparent 70%)",
                }}
              />
              <div
                className="relative mx-auto grid h-16 w-16 place-items-center rounded-full text-lg font-bold text-[#090E24]"
                style={{ background: author.gradient }}
                aria-hidden
              >
                {author.initial}
              </div>
              <h3 className="relative mt-4 font-semibold tracking-tight">{author.name}</h3>
              <p className="relative mt-1 text-xs font-medium uppercase tracking-widest text-neon">
                {author.role}
              </p>
              <p className="relative mt-3 text-sm leading-relaxed text-foreground/65">
                {author.bio}
              </p>
              <a
                href={author.linkedin}
                aria-label={`${author.name} on LinkedIn`}
                className="relative mt-4 inline-flex items-center gap-1.5 text-xs text-foreground/50 transition hover:text-neon"
              >
                <Link2 className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <div
                className="absolute bottom-0 left-0 h-px w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "var(--gradient-highlight)" }}
              />
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
