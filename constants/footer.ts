export interface FooterColumn {
  title: string;
  links: string[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Services",
    links: ["SEO", "Google Ads", "Social Media", "Content", "Email", "Web Development"],
  },
  { title: "Company", links: ["About", "Careers", "Case Studies", "Contact"] },
  { title: "Resources", links: ["Blog", "Insights", "Playbooks", "Guides"] },
];

export const FOOTER_LEGAL_LINKS = ["Privacy", "Terms", "Cookies"] as const;
