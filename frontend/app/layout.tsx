import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "OatMagic — Bulk oat milk for HoReCa, retail, and private label across India",
  description:
    "OatMagic is a B2B-first oat milk supplier. Bulk formats, lab-tested specs, one supplier for HoReCa, retail, and private label across India.",
  metadataBase: new URL("https://oatmagic.in"),
  openGraph: {
    title: "OatMagic — Oat milk built for service",
    description:
      "Bulk formats, lab-tested specs, one supplier for HoReCa, retail, and private label across India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[var(--color-oat-tan)] text-[var(--color-ink-900)] antialiased">
        {/* Global cream grain — Arc/Aesop recipe (multiply, 256px tile, fixed) */}
        <div className="grain" aria-hidden />
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}

