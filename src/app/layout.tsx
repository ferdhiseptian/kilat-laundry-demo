import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { getThemeCssVariables, siteConfig } from "@/config/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.business.name} — ${siteConfig.business.tagline}`,
    template: `%s | ${siteConfig.business.name}`,
  },
  description: siteConfig.business.description,
  keywords: [
    "laundry kiloan",
    `laundry ${siteConfig.business.city}`,
    "laundry express 24 jam",
    "antar jemput laundry",
    siteConfig.business.name,
  ],
  openGraph: {
    title: `${siteConfig.business.name} — ${siteConfig.business.tagline}`,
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
  themeColor: siteConfig.theme.brand[600],
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="id"
      className={jakarta.variable}
      style={getThemeCssVariables()}
    >
      <body className="min-h-dvh bg-white font-sans text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
