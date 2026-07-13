"use client";

import { useEffect, useRef } from "react";

import {
  CONNECTION_COLOR,
  createParticles,
  getParticleCount,
  prefersReducedMotion,
  type Particle,
} from "@/lib/particles";

const CURSOR_RADIUS = 140;
const REPULSE_STRENGTH = 0.35;
const CONNECTION_DISTANCE = 120;
const GLOW_LERP = 0.08;

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const glowPosRef = useRef({ x: -1000, y: -1000 });
  const scrollRef = useRef(0);
  const rafRef = useRef<number>(0);
  const runningRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = prefersReducedMotion();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!reducedMotion) {
        particlesRef.current = createParticles(width, height, getParticleCount(width));
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const onScroll = () => {
      scrollRef.current = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const onLeave = () => {
      mouseRef.current.active = false;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    const onVisibility = () => {
      runningRef.current = document.visibilityState === "visible";
      if (runningRef.current) rafRef.current = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVisibility);

    const tick = () => {
      if (!runningRef.current) return;

      const scrollY = scrollRef.current;
      const parallax = scrollY * 0.04;
      const mouse = mouseRef.current;

      glowPosRef.current.x += (mouse.x - glowPosRef.current.x) * GLOW_LERP;
      glowPosRef.current.y += (mouse.y - glowPosRef.current.y) * GLOW_LERP;

      if (glowRef.current && mouse.active) {
        glowRef.current.style.transform = `translate(${glowPosRef.current.x - 180}px, ${glowPosRef.current.y - 180}px)`;
        glowRef.current.style.opacity = "1";
      } else if (glowRef.current) {
        glowRef.current.style.opacity = "0";
      }

      if (!reducedMotion) {
        ctx.clearRect(0, 0, width, height);
        const particles = particlesRef.current;
        const isMobile = width < 768;
        const connectDistance = isMobile ? 90 : CONNECTION_DISTANCE;

        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy + parallax * p.depth * 0.002;

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;

          p.phase += p.phaseSpeed;
          p.opacity = p.baseOpacity * (0.65 + Math.sin(p.phase) * 0.35);

          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < CURSOR_RADIUS && dist > 0) {
              const force = (1 - dist / CURSOR_RADIUS) * REPULSE_STRENGTH;
              p.x += (dx / dist) * force * 2.5;
              p.y += (dy / dist) * force * 2.5;
              p.opacity = Math.min(0.85, p.opacity + force * 0.3);
            }
          }
        }

        if (!isMobile) {
          for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
              const a = particles[i];
              const b = particles[j];
              const dx = a.x - b.x;
              const dy = a.y - b.y;
              const dist = Math.hypot(dx, dy);
              if (dist < connectDistance) {
                const alpha = (1 - dist / connectDistance) * 0.12;
                ctx.beginPath();
                ctx.strokeStyle = `rgba(${CONNECTION_COLOR}, ${alpha})`;
                ctx.lineWidth = 0.6;
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }
            }
          }
        }

        for (const p of particles) {
          ctx.beginPath();
          ctx.arc(p.x, p.y - parallax * p.depth * 0.15, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity;
          ctx.fill();

          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < CURSOR_RADIUS) {
              const glow = (1 - dist / CURSOR_RADIUS) * 0.25;
              ctx.beginPath();
              ctx.arc(p.x, p.y - parallax * p.depth * 0.15, p.size + 3, 0, Math.PI * 2);
              ctx.fillStyle = p.color;
              ctx.globalAlpha = glow;
              ctx.fill();
            }
          }
        }

        ctx.globalAlpha = 1;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Layer 1: Base */}
      <div className="absolute inset-0 bg-[#090E24]" />

      {/* Layer 2: Animated radial gradients */}
      <div className="absolute inset-0">
        <div
          className="interactive-bg-orb interactive-bg-orb-a absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(closest-side, #B6FFA1, transparent 70%)" }}
        />
        <div
          className="interactive-bg-orb interactive-bg-orb-b absolute -right-20 bottom-0 h-[420px] w-[720px] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(closest-side, #FF5C00, transparent 70%)" }}
        />
        <div
          className="interactive-bg-orb interactive-bg-orb-c absolute top-1/3 -left-32 h-[360px] w-[500px] rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(closest-side, #FEFFA7, transparent 70%)" }}
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 grid-bg opacity-60" />
      </div>

      {/* Layer 3: Canvas particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Layer 4: Cursor glow */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle, rgba(254,255,167,0.15) 0%, rgba(254,255,167,0.05) 35%, transparent 70%)",
          willChange: "transform, opacity",
        }}
      />

      {/* Layer 5: Noise */}
      <div className="noise-overlay" />
    </div>
  );
}
