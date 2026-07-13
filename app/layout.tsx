import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";

import { InteractiveBackground } from "@/components/layout/interactive-background";
import { LOGO_PATH } from "@/constants/brand";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Peak Reach Digital — Growth Marketing That Compounds",
  description:
    "Peak Reach Digital is a performance marketing agency helping ambitious brands scale with SEO, paid media, content, and conversion strategy.",
  metadataBase: new URL("https://peakreach.digital"),
  openGraph: {
    title: "Peak Reach Digital — Growth Marketing That Compounds",
    description:
      "Award-winning digital growth agency for ambitious brands. SEO, paid media, content, and CRO built to compound.",
    type: "website",
    locale: "en_US",
    siteName: "Peak Reach Digital",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peak Reach Digital — Growth Marketing That Compounds",
    description:
      "Award-winning digital growth agency for ambitious brands. SEO, paid media, content, and CRO built to compound.",
  },
  icons: {
    icon: LOGO_PATH,
    apple: LOGO_PATH,
  },
};

export const viewport: Viewport = {
  themeColor: "#090E24",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="bg-[#090E24] antialiased">
        <InteractiveBackground />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
