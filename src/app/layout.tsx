import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { getThemeCssVariables, siteConfig } from "@/config/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.business.name} | ${siteConfig.business.tagline}`,
    template: `%s | ${siteConfig.business.name}`,
  },
  description: siteConfig.business.description,
  keywords: [
    "laundry kiloan bandung",
    `laundry ${siteConfig.business.city}`,
    "laundry coblong dago",
    "laundry express 24 jam",
    "antar jemput laundry",
    siteConfig.business.name,
  ],
  openGraph: {
    title: `${siteConfig.business.name} | ${siteConfig.business.tagline}`,
    description: siteConfig.business.description,
    locale: "id_ID",
    type: "website",
    siteName: siteConfig.business.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.theme.brand[700],
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${spaceGrotesk.variable}`}
      style={getThemeCssVariables()}
    >
      <body className="min-h-dvh bg-[#F7F9FB] font-sans text-[#111827] antialiased">
        {children}
      </body>
    </html>
  );
}
