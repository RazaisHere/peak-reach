"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, User } from "lucide-react";

import { CardImage } from "@/components/shared/card-image";
import { INSIGHT_ARTICLES } from "@/constants/insights";
import { getPlaceholderImage } from "@/constants/placeholders";
import { FadeUp, Section } from "@/components/shared/section";

function ArticleCard({ article, index }: { article: (typeof INSIGHT_ARTICLES)[0]; index: number }) {
  return (
    <FadeUp>
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="surface-card group flex h-full flex-col overflow-hidden rounded-2xl"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <CardImage
            src={getPlaceholderImage(article.category, index)}
            alt={article.title}
            className="absolute inset-0"
          />
          <div
            className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full opacity-50 blur-3xl transition-opacity group-hover:opacity-80"
            style={{ background: article.glow }}
          />
          <span className="absolute top-4 left-4 z-10 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-widest backdrop-blur">
            {article.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold leading-snug tracking-tight">{article.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/65">
            {article.excerpt}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-foreground/50">
            <span className="flex items-center gap-1">
              <User className="h-3.5 w-3.5" /> {article.author}
            </span>
            <span>{article.date}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {article.readTime}
            </span>
          </div>
          <motion.a
            href="#"
            whileHover={{ x: 4 }}
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-neon"
          >
            Read More
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>
        <div
          className="h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: "var(--gradient-highlight)" }}
        />
      </motion.article>
    </FadeUp>
  );
}

export function ArticlesSection() {
  return (
    <Section
      id="articles"
      eyebrow="Latest Articles"
      title={
        <>
          Expert perspectives. <span className="text-gradient">Actionable playbooks.</span>
        </>
      }
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {INSIGHT_ARTICLES.map((article, index) => (
          <ArticleCard key={article.id} article={article} index={index} />
        ))}
      </div>
    </Section>
  );
}
