export const PLACEHOLDER_IMAGES = {
  seo: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
  analytics:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  ai: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  social:
    "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1200&q=80",
  content:
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
  branding:
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
  email:
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
  ppc: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
  web: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  ecommerce:
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
  team: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  growth:
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
} as const;

const CATEGORY_MAP: Record<string, keyof typeof PLACEHOLDER_IMAGES> = {
  SEO: "seo",
  PPC: "ppc",
  "AI Marketing": "ai",
  "Social Media": "social",
  "Content Marketing": "content",
  Branding: "branding",
  "Email Marketing": "email",
  "Web Development": "web",
  Analytics: "analytics",
};

export function getPlaceholderImage(category?: string, fallbackIndex = 0): string {
  if (category && CATEGORY_MAP[category]) {
    return PLACEHOLDER_IMAGES[CATEGORY_MAP[category]];
  }
  const values = Object.values(PLACEHOLDER_IMAGES);
  return values[fallbackIndex % values.length];
}
