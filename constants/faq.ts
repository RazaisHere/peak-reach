export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "services",
    question: "What digital marketing services do you offer?",
    answer:
      "Peak Reach Digital provides a complete range of digital marketing services including Search Engine Optimization (SEO), Pay-Per-Click (PPC) Advertising, Social Media Marketing, Content Marketing, Email Marketing, Website Design & Development, Branding, Analytics, and Conversion Rate Optimization. Every strategy is customized to meet your business goals.",
  },
  {
    id: "industries",
    question: "Which industries do you specialize in?",
    answer:
      "We work with businesses across multiple industries, including eCommerce, Healthcare, Real Estate, Technology, Education, Finance, Hospitality, Professional Services, Startups, and Local Businesses. Our strategies are tailored to each industry's unique audience and objectives.",
  },
  {
    id: "timeline",
    question: "How long does it take to see results?",
    answer:
      "The timeline depends on the service. Paid advertising can generate results within days, while SEO and content marketing typically take several months to build sustainable organic growth. We provide regular performance reports and continuously optimize campaigns for the best results.",
  },
  {
    id: "custom",
    question: "Do you offer customized marketing strategies?",
    answer:
      "Yes. Every business is different, so we create personalized digital marketing strategies based on your goals, target audience, industry, competition, and budget to maximize return on investment.",
  },
  {
    id: "support",
    question: "Do you provide ongoing support after a project is completed?",
    answer:
      "Absolutely. We offer continuous optimization, performance monitoring, technical support, campaign management, and strategic guidance to ensure long-term success and measurable business growth.",
  },
  {
    id: "metrics",
    question: "How do you measure the success of marketing campaigns?",
    answer:
      "We track key performance indicators such as website traffic, search rankings, conversion rates, lead generation, return on ad spend (ROAS), customer acquisition cost, engagement metrics, and overall return on investment using advanced analytics and reporting tools.",
  },
  {
    id: "start",
    question: "How do I get started with Peak Reach Digital?",
    answer:
      "Getting started is simple. Schedule a free consultation with our team, discuss your business goals, and we'll prepare a customized strategy designed to help you achieve sustainable digital growth.",
  },
];

export const FAQ_WHY_CHOOSE = [
  {
    title: "Experienced Digital Marketing Experts",
    desc: "Our team brings years of hands-on experience across SEO, paid media, content, and conversion strategy.",
    icon: "award",
  },
  {
    title: "Transparent Communication",
    desc: "Clear updates, honest reporting, and open dialogue so you always know where your campaigns stand.",
    icon: "message",
  },
  {
    title: "Data-Driven Strategies",
    desc: "Every recommendation is backed by analytics, testing, and proven frameworks — not guesswork.",
    icon: "chart",
  },
  {
    title: "Measurable Business Growth",
    desc: "We focus on KPIs that matter: traffic, leads, conversions, and ROI you can track and trust.",
    icon: "trending",
  },
] as const;
