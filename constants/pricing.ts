export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  popular?: boolean;
  gradient: [string, string];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "startup",
    name: "Startup",
    price: 59.99,
    period: "Month",
    gradient: ["#1a2550", "#131B3D"],
    features: [
      "1 Website",
      "Basic SEO Optimization",
      "Mobile-Responsive Design",
      "Free SSL Certificate",
      "5 Stock Images Included",
      "3 Pages (Home, About, Contact)",
    ],
  },
  {
    id: "scaleup",
    name: "Scaleup",
    price: 199.99,
    period: "Month",
    popular: true,
    gradient: ["#1e2d5c", "#0f1838"],
    features: [
      "Everything in Startup Plan",
      "Advanced SEO Tools",
      "Priority Email & Chat Support",
      "10 Stock Images Included",
      "Social Media Integration",
      "Newsletter Signup Integration",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 299.99,
    period: "Month",
    gradient: ["#151f45", "#0a0f28"],
    features: [
      "Premium SEO & Marketing Tools",
      "Dedicated Account Manager",
      "Phone, Chat & Email Support",
      "Custom Design & Development",
      "Ecommerce Functionality",
      "Team Collaboration Features",
    ],
  },
];

export type ComparisonValue = boolean | string;

export interface ComparisonRow {
  feature: string;
  startup: ComparisonValue;
  scaleup: ComparisonValue;
  enterprise: ComparisonValue;
}

export const PRICING_COMPARISON: ComparisonRow[] = [
  { feature: "Websites", startup: "1", scaleup: "3", enterprise: "Unlimited" },
  { feature: "SEO", startup: "Basic", scaleup: "Advanced", enterprise: "Premium" },
  {
    feature: "Support",
    startup: "Email",
    scaleup: "Email & Chat",
    enterprise: "Phone, Chat & Email",
  },
  {
    feature: "Design Customization",
    startup: "Template",
    scaleup: "Semi-Custom",
    enterprise: "Fully Custom",
  },
  { feature: "Marketing Tools", startup: false, scaleup: true, enterprise: true },
  { feature: "Social Media Integration", startup: false, scaleup: true, enterprise: true },
  { feature: "Newsletter Integration", startup: false, scaleup: true, enterprise: true },
  { feature: "Account Manager", startup: false, scaleup: false, enterprise: true },
  { feature: "Ecommerce", startup: false, scaleup: false, enterprise: true },
  { feature: "Team Collaboration", startup: false, scaleup: false, enterprise: true },
];

export const PRICING_WHY_CHOOSE = [
  {
    title: "Transparent Pricing",
    desc: "Clear, upfront pricing with no surprises. Know exactly what you're paying for.",
    icon: "dollar",
  },
  {
    title: "No Hidden Fees",
    desc: "What you see is what you get. No setup fees, no surprise charges.",
    icon: "shield",
  },
  {
    title: "Dedicated Experts",
    desc: "Work with seasoned digital marketing professionals invested in your success.",
    icon: "users",
  },
  {
    title: "ROI-Focused Strategy",
    desc: "Every decision is backed by data and designed to maximize your return.",
    icon: "chart",
  },
  {
    title: "Fast Delivery",
    desc: "Efficient workflows and proven processes get your project live quickly.",
    icon: "zap",
  },
  {
    title: "Ongoing Support",
    desc: "Continuous optimization and support to keep your business growing.",
    icon: "headphones",
  },
] as const;

export const PRICING_PROCESS = [
  {
    step: "01",
    title: "Choose a Plan",
    desc: "Select the package that fits your goals and budget.",
  },
  {
    step: "02",
    title: "Schedule Consultation",
    desc: "Meet with our team to align on vision, scope, and timeline.",
  },
  {
    step: "03",
    title: "Strategy & Planning",
    desc: "We craft a tailored roadmap for your digital growth.",
  },
  {
    step: "04",
    title: "Design & Development",
    desc: "Our experts build and refine your solution with precision.",
  },
  { step: "05", title: "Launch", desc: "Go live with confidence and a polished digital presence." },
  {
    step: "06",
    title: "Continuous Growth",
    desc: "Ongoing optimization, reporting, and strategic improvements.",
  },
] as const;

export const PRICING_FAQ = [
  {
    question: "Can I upgrade my plan later?",
    answer:
      "Absolutely. You can upgrade at any time as your business grows. We'll prorate the difference and seamlessly transition your services to the higher tier.",
  },
  {
    question: "Do you require long-term contracts?",
    answer:
      "No long-term contracts required. Our plans are month-to-month, giving you flexibility. Enterprise clients may opt for annual agreements with additional savings.",
  },
  {
    question: "Can I request custom features?",
    answer:
      "Yes. Scaleup and Enterprise plans include customization options. We can add bespoke features, integrations, and functionality tailored to your needs.",
  },
  {
    question: "Do you offer custom enterprise solutions?",
    answer:
      "We work with larger organizations on fully custom packages including dedicated teams, SLA agreements, and enterprise-grade integrations.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, bank transfers, and PayPal. Enterprise clients can also arrange invoicing with net-30 terms.",
  },
  {
    question: "How quickly can my project start?",
    answer:
      "Most projects kick off within 5–7 business days after plan selection and consultation. Rush timelines are available for Enterprise clients.",
  },
] as const;

export const PRICING_TESTIMONIALS = [
  {
    quote:
      "Peak Reach Digital delivered exactly what they promised. Our new website and SEO strategy doubled our inbound leads in three months.",
    name: "Sarah Mitchell",
    role: "Founder",
    company: "Bloom Wellness Co.",
    initial: "SM",
    gradient: "linear-gradient(135deg, #B6FFA1, #FEFFA7)",
  },
  {
    quote:
      "The Scaleup plan was perfect for our growing agency. Professional, responsive, and the ROI has been incredible.",
    name: "James Rodriguez",
    role: "CEO",
    company: "Vertex Solutions",
    initial: "JR",
    gradient: "linear-gradient(135deg, #FEFFA7, #FF5C00)",
  },
  {
    quote:
      "Enterprise-level service without the enterprise-level headaches. Our dedicated account manager keeps everything on track.",
    name: "Emily Chen",
    role: "Marketing Director",
    company: "NovaTech Industries",
    initial: "EC",
    gradient: "linear-gradient(135deg, #6EE7FF, #B6FFA1)",
  },
] as const;
