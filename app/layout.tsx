import type { Metadata } from "next";
import { Playfair_Display, Inter, Crimson_Text } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSocial from "@/components/ui/FloatingSocial";
import BackToTop from "@/components/ui/BackToTop";
import ReportBodyButton from "@/components/ui/ReportBodyButton";
import ScrollToTop from "@/components/ui/ScrollToTop";
import siteData from "@/content/site.json";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const crimson = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-crimson",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteData.seo.defaultTitle,
    template: siteData.seo.titleTemplate,
  },
  description: siteData.seo.defaultDescription,
  keywords: siteData.seo.keywords,
  openGraph: {
    title: siteData.seo.defaultTitle,
    description: siteData.seo.defaultDescription,
    type: "website",
    locale: "en_IN",
    siteName: siteData.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteData.seo.defaultTitle,
    description: siteData.seo.defaultDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} ${crimson.variable} font-inter antialiased`}
      >
        <ScrollToTop />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingSocial />
        <BackToTop />
        <ReportBodyButton />
      </body>
    </html>
  );
}
