import { SITENAME, SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";
import PlausibleProvider from "next-plausible";
import SiteFooter from "./_components/site-footer";
import SiteHeader from "./_components/site-header";

import "./globals.css";

import "./letter.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITENAME,
    template: `%s`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITENAME,
    locale: "en_GB",
    images: [{ url: "/opengraph-image" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@robindeneef",
    creator: "@robindeneef",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PlausibleProvider domain="robindeneef.com" taggedEvents>

    <html lang="en">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta
          name="msapplication-config"
          content="/favicon/browserconfig.xml"
        />
        <meta name="theme-color" content="#faf9f2" />
        <link rel="alternate" type="application/rss+xml" title="Robin De Neef — Writing" href="/rss.xml" />
      </head>
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <main>
          <SiteHeader />
          <div id="content" tabIndex={-1}>{children}</div>
          <SiteFooter />
        </main>
      </body>
    </html>
    </PlausibleProvider>
  );
}
