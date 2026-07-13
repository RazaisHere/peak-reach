"use client";

import { motion } from "framer-motion";
import { Calendar, Car, MapPin, Train } from "lucide-react";

import { OFFICE_DETAILS } from "@/constants/contact";
import { FadeUp, Section } from "@/components/shared/section";

export function OfficeSection() {
  return (
    <Section
      id="office"
      eyebrow="Our Office"
      title={
        <>
          Visit us or <span className="text-gradient">connect remotely.</span>
        </>
      }
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <FadeUp>
          <div className="surface-card relative overflow-hidden rounded-3xl">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1230]">
              <div className="grid-bg absolute inset-0 opacity-30" />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 50%, rgba(182,255,161,0.12), transparent 70%)",
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <MapPin className="h-10 w-10 text-neon" />
                <p className="mt-4 text-lg font-semibold">Google Maps</p>
                <p className="mt-2 max-w-xs text-sm text-foreground/60">
                  Map embed placeholder — replace with your Google Maps iframe when ready.
                </p>
                <div className="mt-6 rounded-full border border-dashed border-white/15 px-4 py-2 text-xs text-foreground/50">
                  40.7128° N, 74.0060° W
                </div>
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_20px_#FF5C00]"
              />
            </div>
          </div>
        </FadeUp>

        <div className="space-y-5">
          {[
            {
              icon: MapPin,
              title: "Office Address",
              lines: [OFFICE_DETAILS.address, OFFICE_DETAILS.city],
            },
            {
              icon: Calendar,
              title: "Business Hours",
              lines: [OFFICE_DETAILS.hours],
            },
            {
              icon: Car,
              title: "Parking",
              lines: [OFFICE_DETAILS.parking],
            },
            {
              icon: Train,
              title: "Public Transport",
              lines: [OFFICE_DETAILS.transport],
            },
          ].map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.06}>
              <motion.div whileHover={{ x: 6 }} className="surface-card flex gap-4 rounded-2xl p-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-neon/10">
                  <item.icon className="h-5 w-5 text-neon" />
                </div>
                <div>
                  <h3 className="font-semibold tracking-tight">{item.title}</h3>
                  {item.lines.map((line) => (
                    <p key={line} className="mt-1 text-sm text-foreground/65">
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  );
}
