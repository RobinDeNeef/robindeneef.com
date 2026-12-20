import { Post } from "@/interfaces/post";
import { CONTENT_TYPES, CTAS, TOPICS } from "@/lib/content";
import fs from "fs";
import matter from "gray-matter";
import { join } from "path";

const postsDirectory = join(process.cwd(), "_posts");

export function showDraftPosts(): boolean {
  return process.env.SHOW_DRAFTS === "1";
}

function includePostInBuild(draft: boolean | undefined): boolean {
  return showDraftPosts() || draft !== true;
}

export function getPostSlugs() {
  return fs.readdirSync(postsDirectory).filter((file) => file.endsWith(".mdx"));
}

function check(ok: unknown, slug: string, message: string): asserts ok {
  if (!ok) throw new Error(`_posts/${slug}.mdx: ${message}`);
}

/** The day `lastmod` names, if it's later than the publication day. */
function updatedDate(date: string, lastmod?: string) {
  const day = lastmod?.match(/^\d{4}-\d{2}-\d{2}(?=T|$)/)?.[0];
  return day && day > date.slice(0, 10) ? day : undefined;
}

export function getPostBySlug(slug: string) {
  const realSlug = slug.replace(/\.mdx$/, "");
  const fullPath = join(postsDirectory, `${realSlug}.mdx`);
  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));

  check(data.excerpt, realSlug, "needs an excerpt");
  check(Object.hasOwn(CONTENT_TYPES, data.type), realSlug, `unknown type "${data.type}"`);
  const topics: string[] = data.topics ?? [];
  for (const topic of topics) {
    check((TOPICS as readonly string[]).includes(topic), realSlug, `unknown topic "${topic}"`);
  }
  for (const other of data.related ?? []) {
    check(fs.existsSync(join(postsDirectory, `${other}.mdx`)), realSlug, `related post "${other}" doesn't exist`);
  }
  let cta = data.cta;
  if (typeof cta === "string") {
    check(Object.hasOwn(CTAS, cta), realSlug, `unknown cta "${cta}"`);
    cta = CTAS[cta as keyof typeof CTAS];
  }
  check(!cta || (cta.text && cta.label && cta.href), realSlug, "cta needs text, label and href");

  return {
    ...data,
    topics,
    cta,
    updated: updatedDate(data.date, data.lastmod),
    slug: realSlug,
    content,
  } as Post;
}

export function getAllPosts(): Post[] {
  return getPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post) => includePostInBuild(post.draft))
    // sort posts by date in descending order
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1));
}

/** Hand-picked posts first (by `featured` number), topped up with the newest. */
export function getSelectedPosts(count: number): Post[] {
  const posts = getAllPosts();
  const picked = posts
    .filter((post) => post.featured)
    .sort((a, b) => a.featured! - b.featured!);
  return [...picked, ...posts.filter((post) => !post.featured)].slice(0, count);
}

export function getRelatedPosts(post: Post, count = 3): Post[] {
  const others = getAllPosts().filter((other) => other.slug !== post.slug);
  if (post.related?.length) {
    return post.related.flatMap((slug) => others.find((other) => other.slug === slug) ?? []);
  }
  const shared = (other: Post) => other.topics.filter((topic) => post.topics.includes(topic)).length;
  return others
    .filter((other) => shared(other) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, count);
}
