import type { Metadata } from "next";
import { SITE_URL, SITENAME, SITE_DESCRIPTION } from "@/lib/constants";

const TWITTER_HANDLE = "@robindeneef";

export function pageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "",
  ogImage = "/opengraph-image",
  article,
}: {
  title: string;
  description?: string;
  path?: string;
  ogImage?: string;
  article?: { published: string; updated?: string; tags?: string[] };
}): Metadata {
  const canonical = `${SITE_URL}${path}`;
  const images = [{ url: ogImage, width: 1200, height: 630, alt: title }];
  const shared = { url: canonical, title, description, siteName: SITENAME, locale: "en_GB", images };

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.published,
          modifiedTime: article.updated,
          authors: [`${SITE_URL}/about/`],
          tags: article.tags,
        }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      images: [ogImage],
    },
  };
}

export function postOpenGraphImagePath(slug: string) {
  return `/blog/${slug}/opengraph-image`;
}
