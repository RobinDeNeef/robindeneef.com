import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

// Load compiled RSS builder via ts - use dynamic import of built lib is heavy;
// duplicate minimal logic for postbuild static export.
import matter from "gray-matter";
import { readdirSync, readFileSync } from "node:fs";

const SITE_URL = "https://robindeneef.com";
const SITENAME = "Robin De Neef";
const SITE_DESCRIPTION =
  "I founded Sobrino Studios. I run AdProphet — creative strategy and ad intelligence for D2C brands on Meta. I'm building a small portfolio of internet products in public.";

function escapeXml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const postsDir = join(root, "_posts");
const posts = readdirSync(postsDir)
  .filter((f) => f.endsWith(".mdx"))
  .map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const { data, content } = matter(readFileSync(join(postsDir, file), "utf8"));
    return { slug, title: data.title, date: data.date, excerpt: content.slice(0, 100) };
  })
  .sort((a, b) => (a.date > b.date ? -1 : 1));

const items = posts
  .map((post) => {
    const link = `${SITE_URL}/blog/${post.slug}/`;
    const pubDate = new Date(post.date).toUTCString();
    const description = escapeXml(post.excerpt?.slice(0, 280) || post.title);
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${description}</description>
    </item>`;
  })
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITENAME)} — Writing</title>
    <link>${SITE_URL}/blog/</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

const outDir = join(root, "public");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "rss.xml"), xml, "utf8");
console.log("Wrote public/rss.xml");