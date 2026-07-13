"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { BLOG_CATEGORIES, BLOG_POSTS, type BlogCategory, type BlogPost } from "@/constants/blog";
import { FadeUp } from "@/components/shared/section";
import { cn } from "@/lib/utils";

interface BlogSearchFilterProps {
  onFilter: (posts: BlogPost[]) => void;
}

export function BlogSearchFilter({ onFilter }: BlogSearchFilterProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<BlogCategory>("All");
  const [focused, setFocused] = useState(false);

  const filtered = useMemo(() => {
    let results = [...BLOG_POSTS];

    if (category === "Popular") {
      results = results.filter((p) => p.popular);
    } else if (category !== "All" && category !== "Newest") {
      results = results.filter((p) => p.category === category);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }

    return results;
  }, [query, category]);

  useEffect(() => {
    onFilter(filtered);
  }, [filtered, onFilter]);

  return (
    <section className="pb-8">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <motion.div
              animate={
                focused
                  ? {
                      boxShadow: "0 0 0 1px rgba(182,255,161,0.3), 0 0 24px rgba(182,255,161,0.1)",
                    }
                  : { boxShadow: "0 0 0 0px transparent" }
              }
              transition={{ duration: 0.3 }}
              className="relative rounded-2xl border border-white/10 bg-white/[0.02]"
            >
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-foreground/40" />
              <input
                type="search"
                placeholder="Search articles, topics, strategies..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                aria-label="Search blog articles"
                className="h-12 w-full rounded-2xl bg-transparent pr-4 pl-11 text-sm outline-none placeholder:text-foreground/40"
              />
            </motion.div>

            <div className="mt-5 flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <motion.button
                  key={cat}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300",
                    category === cat
                      ? "border-neon/40 bg-neon/10 text-neon shadow-[0_0_16px_rgba(182,255,161,0.15)]"
                      : "border-white/10 text-foreground/65 hover:border-white/20 hover:text-foreground",
                  )}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
