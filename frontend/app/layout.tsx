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
    default: "Architecture Firm in Kerala | VARATECT",
    template: "%s | VARATECT",
  },
  description:
    "VARATECT provides architecture, home design, interiors and renovation for projects in Pathanamthitta and across Kerala.",
  applicationName: "VARATECT",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "VARATECT",
    url: "https://varatect.com",
    title: "Architecture Firm in Kerala | VARATECT",
    description:
      "Architecture, home design, interiors and renovation for projects in Pathanamthitta and across Kerala.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Architecture Firm in Kerala | VARATECT",
    description:
      "Architecture, home design, interiors and renovation for projects in Pathanamthitta and across Kerala.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VARATECT",
  url: "https://varatect.com/",
  logo: "https://varatect.com/images/varatect-logo.png",
  email: "studiovaratect@gmail.com",
  sameAs: [
    "https://www.instagram.com/varatect/",
    "https://www.linkedin.com/company/107967548/",
  ],
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Kerala",
    },
    {
      "@type": "City",
      name: "Pathanamthitta",
    },
  ],
  knowsAbout: [
    "Architecture",
    "Residential design",
    "Interior design",
    "Renovation",
    "Commercial design",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <BrandLoader />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(organizationJsonLd),
              }}
            />
            {children}
            <FloatingWhatsAppButton />
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
