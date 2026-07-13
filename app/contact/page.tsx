import type { Metadata } from "next";

import { ContactPage } from "@/features/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact Us — Peak Reach Digital",
  description:
    "Get in touch with Peak Reach Digital. Book a free consultation, send a message, or connect with our team for data-driven digital marketing growth.",
  openGraph: {
    title: "Contact Us — Peak Reach Digital",
    description:
      "Reach out to Peak Reach Digital for SEO, paid media, content, and full-stack growth marketing.",
    type: "website",
  },
};

export default function Contact() {
  return <ContactPage />;
}
