export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Insights", href: "/insights" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

export const NAV_CTA = {
  label: "Book Free Strategy Call",
  href: "/contact",
} as const;

export const NAV_TAGLINE = "The growth partner for ambitious brands.";

export const NAV_SOCIAL = [
  { label: "LinkedIn", href: "#", initial: "in" },
  { label: "X", href: "#", initial: "x" },
  { label: "Instagram", href: "#", initial: "ig" },
] as const;
