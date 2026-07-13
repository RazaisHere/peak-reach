"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  type InsightArticle,
  type InsightCategory,
} from "@/constants/insights";
import { FadeUp } from "@/components/shared/section";
import { cn } from "@/lib/utils";

interface SearchFilterProps {
  onFilter: (articles: InsightArticle[]) => void;
}

export function SearchFilter({ onFilter }: SearchFilterProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<InsightCategory>("All");

  const filtered = useMemo(() => {
    let results = [...INSIGHT_ARTICLES];

    if (category === "Most Popular") {
      results = results.filter((a) => a.popular);
    } else if (category !== "All" && category !== "Newest") {
      results = results.filter((a) => a.category === category);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q),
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
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-foreground/40" />
              <input
                type="search"
                placeholder="Search articles, topics, strategies..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search articles"
                className="h-12 w-full rounded-full border border-white/10 bg-white/5 pr-4 pl-11 text-sm outline-none placeholder:text-foreground/40 focus:border-neon/40 focus:ring-2 focus:ring-neon/20"
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {INSIGHT_CATEGORIES.map((cat) => (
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
