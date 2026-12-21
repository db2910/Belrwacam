import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/ui/json-ld";
import { MotionProvider } from "@/components/ui/reveal";
import { company } from "@/data/company";
import { isIndexableDeployment } from "@/lib/deployment";
import { siteStructuredData } from "@/lib/structured-data";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const verification = isIndexableDeployment() ? process.env.GOOGLE_SITE_VERIFICATION?.trim() : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: company.name,
  description: company.description,
  ...(verification && { verification: { google: verification } }),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1}><MotionProvider>{children}</MotionProvider></main>
        <Footer />
        <JsonLd data={siteStructuredData()} />
      </body>
    </html>
  );
}
