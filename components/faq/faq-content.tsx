"use client";

import { motion } from "framer-motion";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Minus, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { FadeUp } from "@/components/shared/section";
import { FAQ_ITEMS, type FaqItem } from "@/constants/faq";
import { cn } from "@/lib/utils";

function FaqAccordionItem({ item, index }: { item: FaqItem; index: number }) {
  return (
    <FadeUp delay={index * 0.05}>
      <AccordionPrimitive.Item
        value={item.id}
        className="group surface-card overflow-hidden rounded-2xl border border-white/5 transition-all duration-300 hover:border-neon/20 hover:shadow-[0_0_30px_rgba(182,255,161,0.08)]"
      >
        <AccordionPrimitive.Header className="flex">
          <AccordionPrimitive.Trigger
            className={cn(
              "flex flex-1 items-center justify-between gap-4 px-6 py-5 text-left text-base font-medium text-foreground transition-colors",
              "hover:text-neon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              "[&[data-state=open]]:text-neon",
              "[&[data-state=open]_.faq-icon-plus]:hidden [&[data-state=open]_.faq-icon-minus]:flex",
            )}
          >
            <span>{item.question}</span>
            <span
              className={cn(
                "grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 transition-all duration-300",
                "group-hover:border-neon/30 group-hover:bg-neon/10",
              )}
            >
              <Plus className="faq-icon-plus h-4 w-4 text-foreground/70" />
              <Minus className="faq-icon-minus hidden h-4 w-4 text-neon" />
            </span>
          </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
        <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
          <div className="border-t border-white/5 px-6 pt-4 pb-5 text-sm leading-relaxed text-foreground/65">
            {item.answer}
          </div>
        </AccordionPrimitive.Content>
      </AccordionPrimitive.Item>
    </FadeUp>
  );
}

export function FaqContent() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const filtered = useMemo(() => {
    if (!query.trim()) return FAQ_ITEMS;
    const q = query.toLowerCase();
    return FAQ_ITEMS.filter(
      (item) => item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <section id="faq-list" className="pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <FadeUp>
          <motion.div
            animate={
              focused
                ? { boxShadow: "0 0 0 1px rgba(182,255,161,0.3), 0 0 24px rgba(182,255,161,0.1)" }
                : { boxShadow: "0 0 0 0px transparent" }
            }
            transition={{ duration: 0.3 }}
            className="surface-card relative rounded-2xl"
          >
            <Search className="pointer-events-none absolute top-1/2 left-5 h-4 w-4 -translate-y-1/2 text-foreground/40" />
            <input
              type="search"
              placeholder="Search for a question..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              aria-label="Search FAQ questions"
              className="h-14 w-full rounded-2xl bg-transparent pr-5 pl-12 text-sm outline-none placeholder:text-foreground/40"
            />
          </motion.div>
        </FadeUp>

        <div className="mt-8 space-y-3">
          {filtered.length === 0 ? (
            <FadeUp>
              <p className="py-12 text-center text-foreground/60">
                No questions match your search. Try different keywords or{" "}
                <a href="/contact" className="text-neon underline-offset-2 hover:underline">
                  contact our team
                </a>
                .
              </p>
            </FadeUp>
          ) : (
            <AccordionPrimitive.Root type="single" collapsible className="space-y-3">
              {filtered.map((item, i) => (
                <FaqAccordionItem key={item.id} item={item} index={i} />
              ))}
            </AccordionPrimitive.Root>
          )}
        </div>
      </div>
    </section>
  );
}
