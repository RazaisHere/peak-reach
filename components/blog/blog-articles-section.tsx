"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import type { ReactNode } from "react";

import { CardImage } from "@/components/shared/card-image";
import { BLOG_TAGS, MOST_READ_POSTS, RECENT_POSTS, type BlogPost } from "@/constants/blog";
import { getPlaceholderImage } from "@/constants/placeholders";
import { FadeUp } from "@/components/shared/section";
import { cn } from "@/lib/utils";

function SidebarBlock({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("surface-card rounded-2xl p-5", className)}>
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-neon">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function BlogSidebar() {
  return (
    <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
      <FadeUp>
        <SidebarBlock title="Most Read Articles">
          <ul className="space-y-4">
            {MOST_READ_POSTS.map((post, i) => (
              <li key={post.id}>
                <a href="#" className="group flex gap-3 text-sm transition-colors hover:text-neon">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/5 text-xs font-bold text-neon">
                    {i + 1}
                  </span>
                  <div>
                    <span className="font-medium leading-snug group-hover:text-neon">
                      {post.title}
                    </span>
                    <span className="mt-1 flex items-center gap-1 text-xs text-foreground/50">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </SidebarBlock>
      </FadeUp>

      <FadeUp delay={0.08}>
        <SidebarBlock title="Recent Posts">
          <ul className="space-y-3">
            {RECENT_POSTS.map((post) => (
              <li key={post.id}>
                <a
                  href="#"
                  className="group flex items-center justify-between gap-2 text-sm transition-colors"
                >
                  <span className="font-medium text-foreground/80 group-hover:text-neon">
                    {post.title}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-foreground/30 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neon" />
                </a>
              </li>
            ))}
          </ul>
        </SidebarBlock>
      </FadeUp>

      <FadeUp delay={0.12}>
        <SidebarBlock title="Categories">
          <div className="flex flex-wrap gap-2">
            {["SEO", "PPC", "AI Marketing", "Social Media", "Content Marketing", "Branding"].map(
              (cat) => (
                <a
                  key={cat}
                  href="#"
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-foreground/70 transition hover:border-neon/30 hover:text-neon"
                >
                  {cat}
                </a>
              ),
            )}
          </div>
        </SidebarBlock>
      </FadeUp>

      <FadeUp delay={0.16}>
        <SidebarBlock title="Tags">
          <div className="flex flex-wrap gap-2">
            {BLOG_TAGS.map((tag) => (
              <a
                key={tag}
                href="#"
                className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs text-foreground/65 transition hover:border-neon/30 hover:text-neon"
              >
                {tag}
              </a>
            ))}
          </div>
        </SidebarBlock>
      </FadeUp>
    </aside>
  );
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <FadeUp>
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="surface-card group flex h-full flex-col overflow-hidden rounded-2xl"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <CardImage
            src={getPlaceholderImage(post.category, index)}
            alt={post.title}
            className="absolute inset-0"
          />
          <span className="absolute top-4 left-4 z-10 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-widest backdrop-blur">
            {post.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold leading-snug tracking-tight">{post.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/65">{post.excerpt}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-foreground/50">
            <span>{post.author}</span>
            <span>{post.date}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {post.readTime}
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

interface BlogArticlesSectionProps {
  posts: BlogPost[];
}

export function BlogArticlesSection({ posts }: BlogArticlesSectionProps) {
  return (
    <section id="blog-articles" className="pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <div className="mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-neon">Latest Articles</div>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Fresh perspectives. <span className="text-gradient">Actionable insights.</span>
            </h2>
          </div>
        </FadeUp>

        <div className="grid gap-10 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_340px]">
          <div>
            {posts.length === 0 ? (
              <p className="py-12 text-center text-foreground/60">No articles match your search.</p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {posts.map((post, index) => (
                  <BlogCard key={post.id} post={post} index={index} />
                ))}
              </div>
            )}
          </div>
          <BlogSidebar />
        </div>
      </div>
    </section>
  );
}
