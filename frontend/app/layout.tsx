import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://oatmagic.in"),
  title: {
    default: "OatMagic — Bulk oat milk for HoReCa, retail, and private label across India",
    template: "%s · OatMagic",
  },
  description:
    "OatMagic is a B2B-first oat milk supplier. Bulk formats, lab-tested specs, one supplier for HoReCa, retail, and private label across India.",
  applicationName: "OatMagic",
  keywords: [
    "oat milk India",
    "bulk oat milk",
    "B2B oat milk",
    "HoReCa supplier",
    "private label oat milk",
    "foodservice India",
    "barista oat milk",
  ],
  authors: [{ name: "OatMagic" }],
  creator: "OatMagic",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "OatMagic — Oat milk built for service",
    description:
      "Bulk formats, lab-tested specs, one supplier for HoReCa, retail, and private label across India.",
    url: "https://oatmagic.in",
    siteName: "OatMagic",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OatMagic — Oat milk built for service",
    description:
      "Bulk formats, lab-tested specs, one supplier for HoReCa, retail, and private label across India.",
    creator: "@oatmagic",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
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
        <Header />
        {children}
        <Footer />
        <StickyCta />
      </body>
    </html>
  );
}

