"use client";

import { Link2 } from "lucide-react";
import { motion } from "framer-motion";

import { TEAM_MEMBERS } from "@/constants/about";
import { FadeUp, Section } from "@/components/shared/section";

export function OurTeam() {
  return (
    <Section
      id="team"
      eyebrow="Our Team"
      title={
        <>
          The people behind <span className="text-gradient">your growth.</span>
        </>
      }
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM_MEMBERS.map((member, i) => (
          <FadeUp key={member.name} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative overflow-hidden rounded-3xl p-6"
            >
              <div
                className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
                style={{ background: "radial-gradient(closest-side, #B6FFA1, transparent 70%)" }}
              />
              <div className="relative">
                <div
                  className="mx-auto grid h-24 w-24 place-items-center rounded-2xl text-2xl font-bold text-[#090E24]"
                  style={{ background: member.gradient }}
                >
                  {member.initial}
                </div>
                <h3 className="mt-5 text-center text-lg font-semibold tracking-tight">
                  {member.name}
                </h3>
                <p className="mt-1 text-center text-sm text-neon">{member.role}</p>
                <p className="mt-3 text-center text-sm text-foreground/65">{member.desc}</p>
                <a
                  href="#"
                  aria-label={`${member.name} on LinkedIn`}
                  className="mt-5 mx-auto grid h-9 w-9 place-items-center rounded-full border border-white/10 text-foreground/60 transition hover:border-neon/40 hover:text-neon"
                >
                  <Link2 className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
