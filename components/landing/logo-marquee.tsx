import { BRAND_NAMES } from "@/constants/brands";

export function LogoMarquee() {
  const row = [...BRAND_NAMES, ...BRAND_NAMES];

  return (
    <section className="border-y border-white/5 py-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-6 text-center text-xs uppercase tracking-[0.25em] text-foreground/50">
          Trusted by businesses worldwide
        </div>
        <div
          className="overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <div className="marquee flex w-max gap-16 whitespace-nowrap">
            {row.map((b, i) => (
              <span
                key={`${b}-${i}`}
                className="text-xl font-medium tracking-tight text-foreground/40 transition hover:text-foreground"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
