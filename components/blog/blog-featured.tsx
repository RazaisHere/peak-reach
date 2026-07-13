"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, User } from "lucide-react";

import { CardImage } from "@/components/shared/card-image";
import { FEATURED_BLOG_POST } from "@/constants/blog";
import { getPlaceholderImage } from "@/constants/placeholders";
import { FadeUp } from "@/components/shared/section";

export function BlogFeatured() {
  const post = FEATURED_BLOG_POST;

  return (
    <section className="pb-12">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <motion.article
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="surface-card group relative overflow-hidden rounded-3xl"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[400px]">
                <CardImage
                  src={getPlaceholderImage(post.category)}
                  alt={post.title}
                  className="absolute inset-0"
                  priority
                />
                <span className="absolute top-5 left-5 z-10 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-neon backdrop-blur">
                  Featured
                </span>
              </div>

              <div className="flex flex-col justify-center p-8 lg:p-12">
                <span className="text-xs uppercase tracking-[0.2em] text-neon">
                  {post.category}
                </span>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  {post.title}
                </h2>
                <p className="mt-4 text-foreground/70 leading-relaxed">{post.excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-foreground/55">
                  <span className="flex items-center gap-1.5">
                    <User className="h-4 w-4" /> {post.author}
                  </span>
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" /> {post.readTime}
                  </span>
                </div>
                <motion.a
                  href="#"
                  whileHover={{ x: 4 }}
                  className="btn-primary mt-8 inline-flex w-fit items-center gap-2"
                >
                  Read Article
                  <ArrowUpRight className="h-4 w-4" />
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
