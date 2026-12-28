import type { Metadata, Viewport } from "next";
import { Roboto, Roboto_Condensed } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { jsonLdPayload, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const roboto = Roboto({ subsets: ["latin"], variable: "--font-roboto", display: "swap", weight: ["400", "500", "700", "900"] });
const condensed = Roboto_Condensed({ subsets: ["latin"], variable: "--font-condensed", display: "swap", weight: ["600", "700", "800", "900"] });

const additionalVerification: Record<string, string> = {};

if (process.env.NEXT_PUBLIC_ADSENSE_CLIENT) {
  additionalVerification["google-adsense-account"] = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
}

if (process.env.BING_SITE_VERIFICATION) {
  additionalVerification["msvalidate.01"] = process.env.BING_SITE_VERIFICATION;
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "MoviesMarvel — The Viewer's Editorial for Film & Television",
    template: "%s | MoviesMarvel",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    title: "MoviesMarvel — The Viewer's Editorial for Film & Television",
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "MoviesMarvel — The Viewer's Editorial for Film & Television",
    description: siteConfig.description,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: Object.keys(additionalVerification).length ? additionalVerification : undefined,
  },
  alternates: {
    types: {
      "application/rss+xml": [{ url: `${siteConfig.url}/feed.xml`, title: "MoviesMarvel RSS feed" }],
    },
  },
};

export const viewport: Viewport = { themeColor: "#05070d", colorScheme: "dark" };

const globalJsonLd = jsonLdPayload(organizationJsonLd(), websiteJsonLd());
const vercelAnalyticsEnabled = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "true";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${roboto.variable} ${condensed.variable}`}>
      <body>
        {/* React hoists this into <head>; Next 16 does not emit alternates.types RSS links from metadata */}
        <link rel="alternate" type="application/rss+xml" href={`${siteConfig.url}/feed.xml`} title="MoviesMarvel RSS feed" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: globalJsonLd }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        ) : null}
        {vercelAnalyticsEnabled ? <Analytics /> : null}
      </body>
    </html>
  );
}
