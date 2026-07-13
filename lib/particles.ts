export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
  size: number;
  opacity: number;
  baseOpacity: number;
  color: string;
  depth: number;
  phase: number;
  phaseSpeed: number;
}

export const PARTICLE_COLORS = ["#FEFFA7", "#B6FFA1", "#FF5C00"] as const;

export const CONNECTION_COLOR = "182, 255, 161";

export function getParticleCount(width: number): number {
  if (width < 768) return 32;
  if (width < 1024) return 55;
  return 85;
}

export function createParticles(width: number, height: number, count: number): Particle[] {
  return Array.from({ length: count }, () => {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const speed = 0.08 + Math.random() * 0.22;
    const angle = Math.random() * Math.PI * 2;

    return {
      x,
      y,
      baseX: x,
      baseY: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 1 + Math.random() * 3,
      opacity: 0.2 + Math.random() * 0.5,
      baseOpacity: 0.2 + Math.random() * 0.5,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      depth: 0.3 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.004 + Math.random() * 0.01,
    };
  });
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
