"use client";

import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";

import { FadeUp, Section } from "@/components/shared/section";
import { PRICING_COMPARISON, type ComparisonValue } from "@/constants/pricing";
import { cn } from "@/lib/utils";

function CellValue({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return (
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className="inline-grid h-6 w-6 place-items-center rounded-full bg-neon/10"
      >
        <Check className="h-3.5 w-3.5 text-neon" strokeWidth={3} />
      </motion.span>
    );
  }
  if (value === false) {
    return <Minus className="mx-auto h-4 w-4 text-foreground/25" aria-label="Not included" />;
  }
  return <span className="text-sm font-medium text-foreground/80">{value}</span>;
}

export function PricingComparison() {
  const columns = ["startup", "scaleup", "enterprise"] as const;
  const labels = ["Startup", "Scaleup", "Enterprise"];

  return (
    <Section
      eyebrow="Compare Plans"
      title={
        <>
          Find the perfect <span className="text-gradient">fit for your business.</span>
        </>
      }
    >
      <FadeUp>
        <div className="surface-card overflow-hidden rounded-3xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="p-5 text-left text-sm font-medium text-foreground/50">Features</th>
                  {labels.map((label, i) => (
                    <th
                      key={label}
                      className={cn(
                        "p-5 text-center text-sm font-semibold",
                        i === 1 ? "text-neon" : "text-foreground",
                      )}
                    >
                      {label}
                      {i === 1 && (
                        <span className="mt-1 block text-[10px] font-normal uppercase tracking-widest text-[#FF5C00]">
                          Most Popular
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRICING_COMPARISON.map((row, ri) => (
                  <motion.tr
                    key={row.feature}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: ri * 0.04 }}
                    className="border-b border-white/5 transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="p-5 text-sm font-medium text-foreground/80">{row.feature}</td>
                    {columns.map((col) => (
                      <td key={col} className="p-5 text-center">
                        <CellValue value={row[col]} />
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </FadeUp>
    </Section>
  );
}
