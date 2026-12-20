import type { Post } from "@/interfaces/post";
import { SITE_DESCRIPTION, SITE_URL, SITENAME } from "./constants";
import { LINKS } from "./links";
import { postOpenGraphImagePath } from "./metadata-helpers";

const PERSON_ID = `${SITE_URL}/#robin`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** One author identity, referenced by @id from every page. */
const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITENAME,
  url: `${SITE_URL}/about/`,
  image: `${SITE_URL}/images/profile.png`,
  description: SITE_DESCRIPTION,
  jobTitle: "Founder of Sobrino Studios, AI operator for marketing teams",
  address: { "@type": "PostalAddress", addressLocality: "Ghent", addressCountry: "BE" },
  worksFor: { "@type": "Organization", name: "Sobrino Studios", url: LINKS.sobrino },
  knowsAbout: ["AI for marketing", "Creative analytics", "E-commerce marketing", "Marketing intelligence", "Applied AI", "Data engineering", "Analytics", "Entrepreneurship"],
  sameAs: [LINKS.linkedin, LINKS.x, LINKS.github, LINKS.substack],
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITENAME,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const homeData = () => graph(website, person);

export const aboutData = () =>
  graph({ "@type": "ProfilePage", url: `${SITE_URL}/about/`, mainEntity: { "@id": PERSON_ID } }, person);

export function postData(post: Post) {
  const url = `${SITE_URL}/blog/${post.slug}/`;
  return graph(
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: url,
      url,
      headline: post.title,
      description: post.excerpt,
      image: `${SITE_URL}${post.featuredImage || postOpenGraphImagePath(post.slug)}`,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      keywords: post.topics,
      inLanguage: "en",
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
    },
    person,
  );
}
