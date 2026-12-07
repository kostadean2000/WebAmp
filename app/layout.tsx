import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { site, siteUrl, services } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WebAmp — Growth Systems for High-Ticket Clinics & Contractors",
    template: "%s | WebAmp",
  },
  description: site.description,
  keywords: [
    "website design for small businesses",
    "AI receptionist",
    "missed-call text-back",
    "dental practice marketing automation",
    "radiology and imaging center patient scheduling",
    "lead generation for plumbers and electricians",
    "appointment booking automation",
    "review management",
    "local SEO",
    "high-ticket lead follow-up",
  ],
  applicationName: "WebAmp",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "WebAmp",
    url: "/",
    title: "WebAmp — Power Your Business Growth with Smarter Technology",
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "WebAmp — growth systems for high-ticket clinics and contractors" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WebAmp — Power Your Business Growth with Smarter Technology",
    description: site.description,
    images: ["/og.png"],
  },
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/icon-512.png", type: "image/png", sizes: "512x512" }], apple: "/apple-icon.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090c",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "WebAmp",
      url: siteUrl,
      logo: `${siteUrl}/webamp-logo.png`,
      description: site.description,
      sameAs: site.socials.filter((s) => s.href).map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "WebAmp",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      // Add address, telephone and areaServed once confirmed for full local SEO.
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: "WebAmp",
      url: siteUrl,
      image: `${siteUrl}/og.png`,
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital growth services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.summary, url: `${siteUrl}/services#${s.slug}` },
        })),
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JS runs, so content is never hidden without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-dvh overflow-x-hidden">
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
