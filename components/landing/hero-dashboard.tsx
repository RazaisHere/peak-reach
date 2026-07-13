"use client";

import { motion } from "framer-motion";
import { Rocket, TrendingUp } from "lucide-react";

function MiniStat({ label, value, trend }: { label: string; value: string; trend: string }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
      <div className="text-[10px] uppercase tracking-widest text-foreground/50">{label}</div>
      <div className="mt-1.5 text-2xl font-semibold tracking-tight">{value}</div>
      <div className="text-[11px] text-neon">{trend}</div>
    </div>
  );
}

function ChannelBar({ label, pct }: { label: string; pct: number }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="text-foreground/60">{label}</span>
        <span className="text-foreground/80">{pct}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
          className="h-full rounded-full"
          style={{ background: "var(--gradient-highlight)" }}
        />
      </div>
    </div>
  );
}

function FakeChart() {
  const pts = "0,90 40,80 80,72 120,60 160,64 200,45 240,38 280,26 320,30 360,14 400,20";
  const circleData = [
    { x: 40, y: 80 },
    { x: 120, y: 60 },
    { x: 200, y: 45 },
    { x: 280, y: 26 },
    { x: 360, y: 14 },
  ];

  return (
    <svg viewBox="0 0 400 100" className="h-32 w-full" aria-hidden>
      <defs>
        <linearGradient id="line" x1="0" x2="1">
          <stop offset="0%" stopColor="#B6FFA1" />
          <stop offset="100%" stopColor="#FF5C00" />
        </linearGradient>
        <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#B6FFA1" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#B6FFA1" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20, 40, 60, 80].map((y) => (
        <line
          key={y}
          x1="0"
          x2="400"
          y1={y}
          y2={y}
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
      ))}
      <motion.polyline
        fill="none"
        stroke="url(#line)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeOut" }}
      />
      <polygon fill="url(#fill)" points={`${pts} 400,100 0,100`} />
      {circleData.map(({ x, y }, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={y}
          r="3"
          fill="#B6FFA1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 + i * 0.15 }}
        />
      ))}
    </svg>
  );
}

export function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div
        className="absolute -inset-10 -z-10 opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(182,255,161,0.25), transparent 55%), radial-gradient(circle at 80% 80%, rgba(255,92,0,0.25), transparent 55%)",
        }}
      />

      <div className="surface-card relative overflow-hidden rounded-3xl p-2">
        <div className="rounded-[22px] bg-[#0B1230] p-5 lg:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-foreground/50">
              <span className="h-2 w-2 rounded-full bg-neon shadow-[0_0_10px_#B6FFA1]" />
              Growth Analytics
            </div>
            <div className="text-[10px] uppercase tracking-widest text-foreground/40">
              Q4 · Live
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <MiniStat label="Traffic" value="482K" trend="+128%" />
            <MiniStat label="Leads" value="3.2K" trend="+64%" />
            <MiniStat label="ROAS" value="6.8×" trend="+41%" />
          </div>

          <div className="mt-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="text-foreground/60">Revenue growth</span>
              <span className="text-neon">▲ 218% YoY</span>
            </div>
            <FakeChart />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <ChannelBar label="Organic" pct={92} />
            <ChannelBar label="Paid" pct={78} />
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="surface-card absolute top-14 -left-6 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-neon/10 text-neon">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs text-foreground/50">Conversion rate</div>
            <div className="text-sm font-semibold">
              8.4% <span className="text-neon">+2.1</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="surface-card absolute -right-4 bottom-10 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary/15 text-primary">
            <Rocket className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs text-foreground/50">New MRR</div>
            <div className="text-sm font-semibold">$184K</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -inset-8 -z-10 rounded-full border border-dashed border-white/5"
      />
    </motion.div>
  );
}
