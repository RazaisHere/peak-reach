"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { newsletterSchema, type NewsletterFormValues } from "@/lib/validations/contact";
import { subscribeNewsletter } from "@/services/contact";
import { Input } from "@/components/ui/input";
import { FadeUp } from "@/components/shared/section";

export function ContactNewsletter() {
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
    <section id="newsletter" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <div className="surface-card relative overflow-hidden rounded-3xl p-10 lg:p-14">
            <div
              className="absolute -top-24 right-0 h-64 w-[420px] rounded-full opacity-25 blur-3xl"
              style={{ background: "radial-gradient(closest-side, #B6FFA1, transparent 70%)" }}
            />
            <div className="relative mx-auto max-w-2xl text-center">
              <div className="text-xs uppercase tracking-[0.2em] text-neon">Newsletter</div>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Stay Updated with <span className="text-gradient">Marketing Insights</span>
              </h2>
              <p className="mt-4 text-foreground/65">
                Monthly playbooks, growth tactics, and channel insights from our senior team. Zero
                fluff, unsubscribe anytime.
              </p>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start"
              >
                <div className="relative flex-1">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-foreground/40"
                    aria-hidden
                  />
                  <Input
                    type="email"
                    placeholder="you@company.com"
                    aria-label="Email address"
                    className="h-12 rounded-full border-white/10 bg-white/5 pl-11 text-base focus-visible:border-neon/40 focus-visible:ring-neon/20"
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
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 text-sm ${status.type === "success" ? "text-neon" : "text-destructive"}`}
                  role="status"
                >
                  {status.message}
                </motion.p>
              )}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
