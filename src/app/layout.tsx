import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/ui/reveal";
import { company, operatingRegion } from "@/data/company";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: { default: company.name, template: `%s | ${company.name}` },
  description: company.description,
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: company.siteUrl,
  logo: company.brand.logo && new URL(company.brand.logo.src, company.siteUrl).href,
  telephone: company.contact.phone?.international,
  description: company.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: company.location.city,
    addressCountry: company.location.countryCode,
  },
  areaServed: operatingRegion,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1}><MotionProvider>{children}</MotionProvider></main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
