import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import BrandLoader from "./components/BrandLoader";
import FloatingWhatsAppButton from "./components/FloatingWhatsAppButton";
import { ThemeProvider } from "./components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://varatect.com"),
  title: {
    default: "VARATECT | Architecture & Interior Design in Kerala",
    template: "%s | VARATECT",
  },
  description:
    "Architecture, interior design, home planning and renovation by VARATECT, a design studio serving clients across Kerala.",
  applicationName: "VARATECT",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "VARATECT",
    url: "https://varatect.com",
    title: "VARATECT | Architecture & Interior Design in Kerala",
    description:
      "Architecture, interior design, home planning and renovation by VARATECT, serving clients across Kerala.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VARATECT | Architecture & Interior Design in Kerala",
    description:
      "Architecture, interior design, home planning and renovation by VARATECT, serving clients across Kerala.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <BrandLoader />
            {children}
            <FloatingWhatsAppButton />
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
