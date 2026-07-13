"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, Mail, Megaphone, Search, Send, TrendingUp } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { newsletterSchema, type NewsletterFormValues } from "@/lib/validations/contact";
import { subscribeNewsletter } from "@/services/contact";
import { Input } from "@/components/ui/input";
import { FadeUp } from "@/components/shared/section";

const FLOATING_ICONS = [Mail, Search, TrendingUp, Megaphone];

export function InsightsNewsletter() {
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: NewsletterFormValues) {
    setStatus(null);
    try {
      const result = await subscribeNewsletter(values.email);
      setStatus({ type: "success", message: result.message });
      reset();
    } catch {
      setStatus({ type: "error", message: "Subscription failed. Please try again." });
    }
  }

  return (
    <section id="insights-newsletter" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 p-10 lg:p-16">
            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1/2 -z-10 opacity-50"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(182,255,161,0.15), rgba(254,255,167,0.1), rgba(255,92,0,0.15), rgba(182,255,161,0.15))",
              }}
            />
            <div className="grid-bg absolute inset-0 -z-10 opacity-40" />

            {FLOATING_ICONS.map((Icon, i) => (
              <motion.div
                key={i}
                aria-hidden
                animate={{ y: [0, -10, 0], opacity: [0.15, 0.35, 0.15] }}
                transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8 }}
                className="pointer-events-none absolute text-neon/30"
                style={{ top: `${20 + i * 15}%`, left: `${10 + i * 20}%` }}
              >
                <Icon className="h-8 w-8" />
              </motion.div>
            ))}

            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Stay Ahead of the <span className="text-gradient">Latest Marketing Trends</span>
              </h2>
              <p className="mt-4 text-foreground/65 leading-relaxed">
                Subscribe to receive expert marketing insights, actionable strategies, industry
                news, and exclusive growth tips directly in your inbox.
              </p>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start"
              >
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                  <Input
                    type="email"
                    placeholder="you@company.com"
                    aria-label="Email address"
                    className="h-12 rounded-full border-white/10 bg-white/5 pl-11 focus-visible:border-neon/40"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="mt-1 text-left text-xs text-destructive">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ scale: 1.02 }}
                  className="btn-primary h-12 shrink-0 px-6 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Subscribe <Send className="h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </form>
              {status && (
                <p
                  className={`mt-4 text-sm ${status.type === "success" ? "text-neon" : "text-destructive"}`}
                >
                  {status.message}
                </p>
              )}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
