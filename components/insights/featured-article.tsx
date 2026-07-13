"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, User } from "lucide-react";

import { CardImage } from "@/components/shared/card-image";
import { FEATURED_ARTICLE } from "@/constants/insights";
import { getPlaceholderImage } from "@/constants/placeholders";
import { FadeUp } from "@/components/shared/section";

export function FeaturedArticle() {
  const article = FEATURED_ARTICLE;

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <motion.article
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="surface-card group relative overflow-hidden rounded-3xl"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[380px]">
                <CardImage
                  src={getPlaceholderImage(article.category)}
                  alt={article.title}
                  className="absolute inset-0"
                  priority
                />
                <span className="absolute top-5 left-5 z-10 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-neon backdrop-blur">
                  Featured
                </span>
              </div>

              <div className="flex flex-col justify-center p-8 lg:p-12">
                <span className="text-xs uppercase tracking-[0.2em] text-neon">
                  {article.category}
                </span>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  {article.title}
                </h2>
                <p className="mt-4 leading-relaxed text-foreground/70">{article.excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-foreground/55">
                  <span className="flex items-center gap-1.5">
                    <User className="h-4 w-4" /> {article.author}
                  </span>
                  <span>{article.date}</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" /> {article.readTime}
                  </span>
                </div>
                <motion.a
                  href="#articles"
                  whileHover={{ x: 4 }}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-neon"
                >
                  Read More
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              </div>
            </div>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "var(--gradient-highlight)" }}
            />
          </motion.article>
        </FadeUp>
      </div>
    </section>
  );
}
