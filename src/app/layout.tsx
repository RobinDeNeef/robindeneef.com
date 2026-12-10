import { SITENAME, SITE_DESCRIPTION, SITE_URL, HOME_OG_IMAGE_URL } from "@/lib/constants";
import type { Metadata } from "next";
import PlausibleProvider from 'next-plausible'

// import { ThemeSwitcher } from "./_components/theme-switcher";

import "./globals.css";

import "./letter.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITENAME,
  description: SITE_DESCRIPTION,
  openGraph: {
    images: [HOME_OG_IMAGE_URL],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PlausibleProvider domain="robindeneef.com">

    <html lang="en">
      <head>
        {/* <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon/favicon-16x16.png"
        />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <link
          rel="mask-icon"
          href="/favicon/safari-pinned-tab.svg"
          color="#000000"
        /> */}
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta
          name="msapplication-config"
          content="/favicon/browserconfig.xml"
        />
        <meta name="theme-color" content="#000" />
        <link rel="alternate" type="application/rss+xml" href="/feed.xml" />
      </head>
      <body>
        {/* <ThemeSwitcher /> */}
        <main><nav aria-label="Primary"><a href="/">Robin De Neef</a><a href="/blog/">Writing</a><a href="/escape-velocity/">Escape Velocity</a><a href="/#work">Work with me</a></nav>{children}</main>
      </body>
    </html>
    </PlausibleProvider>
  );
}
