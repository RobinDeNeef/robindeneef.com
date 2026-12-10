import type { Metadata } from "next";
import { SITE_URL, SITENAME, SITE_DESCRIPTION } from "@/lib/constants";

const TWITTER_HANDLE = "@robindeneef";

export function pageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "",
  ogImage,
}: {
  title: string;
  description?: string;
  path?: string;
  ogImage?: string | { url: string; width?: number; height?: number };
}): Metadata {
  const canonical = `${SITE_URL}${path}`;
  const images =
    ogImage === undefined
      ? [{ url: "/opengraph-image" }]
      : typeof ogImage === "string"
        ? [{ url: ogImage }]
        : [ogImage];

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: path.startsWith("/blog/") ? "article" : "website",
      url: canonical,
      title,
      description,
      siteName: SITENAME,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      images: images.map((i) => (typeof i === "object" ? i.url : i)),
    },
  };
}

export function postOpenGraphImagePath(slug: string) {
  return `/blog/${slug}/opengraph-image`;
}