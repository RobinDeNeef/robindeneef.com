import StoryLink from "../_components/story-link";
import { getAllPosts } from "@/lib/api";
import { pageMetadata } from "@/lib/metadata-helpers";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `Articles | ${SITENAME}`,
  description: "Makerlogs, projects, and letters from the archive.",
  path: "/blog/",
});

export default function Writing() {
  return (
    <section className="writing-index">
      <h1>Articles</h1>
      <p>Makerlogs, projects, and letters from the archive.</p>
      <div className="writing-grid">
        {getAllPosts().map(post => <StoryLink key={post.slug} post={post} />)}
      </div>
    </section>
  );
}