import type { Metadata } from "next";
import { Outfit, Cormorant_Garamond, Inter } from "next/font/google";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  WhatsAppButton,
  CallButton,
  BackToTop,
  CookieConsent,
} from "@/components/shared/FloatingElements";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dentglow.com"),
  title: {
    default: "DentGlow — Premium Dental & Dermatology Clinic",
    template: "%s | DentGlow Clinic",
  },
  description:
    "Premium dental & dermatology care under one roof. Board-certified specialists, state-of-the-art technology, and personalized treatment plans. Book your appointment today.",
  keywords: [
    "dental clinic",
    "dermatology",
    "dentist",
    "skin care",
    "teeth whitening",
    "acne treatment",
    "dental implants",
    "cosmetic dentistry",
    "Noida",
    "India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "DentGlow Clinic",
    title: "DentGlow — Premium Dental & Dermatology Clinic",
    description:
      "Premium dental & dermatology care under one roof. Board-certified specialists, state-of-the-art technology.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "DentGlow Clinic" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DentGlow — Premium Dental & Dermatology Clinic",
    description:
      "Premium dental & dermatology care under one roof. Book your appointment today.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${cormorant.variable} ${inter.variable} font-sans antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        <Navbar />
        <main className="min-h-screen" suppressHydrationWarning>{children}</main>
        <Footer />
        <WhatsAppButton />
        <CallButton />
        <BackToTop />
        <CookieConsent />
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            style: { fontFamily: "var(--font-body)" },
          }}
        />
      </body>
    </html>
  );
}
