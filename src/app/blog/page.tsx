import { getAllPosts } from "@/lib/api";
import { pageMetadata } from "@/lib/metadata-helpers";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `Writing | ${SITENAME}`,
  description: "Makerlogs, projects, and letters from the archive.",
  path: "/blog/",
});

export default function Writing() {
  return (
    <section className="article">
      <h1>Writing</h1>
      <p>Makerlogs, projects, and letters from the archive.</p>
      {getAllPosts().map((post) => (
        <a className="story" href={`/blog/${post.slug}/`} key={post.slug}>
          <div>
            <small>{post.date.slice(0, 10)}</small>
            <h2>{post.title}</h2>
          </div>
        </a>
      ))}
    </section>
  );
}