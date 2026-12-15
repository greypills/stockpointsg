import type { Metadata, Viewport } from "next";
import { Sora, Syne } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Smart Vending Singapore`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "vending machine Singapore",
    "snack vending Singapore",
    "chilled drinks vending",
    "office vending Singapore",
    "school vending machine",
    "cashless vending Singapore",
    "StockPoint",
    "Stockpoint Pte Ltd",
  ],
  authors: [{ name: site.contactName, url: site.url }],
  creator: site.legalName,
  openGraph: {
    type: "website",
    locale: "en_SG",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Smart Vending · Singapore`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Smart Vending · Singapore`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a3d37",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-SG">
      <body className={`${syne.variable} ${sora.variable} antialiased`}>
        <div className="site-shell">
          <Header />
          <main className="site-main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
