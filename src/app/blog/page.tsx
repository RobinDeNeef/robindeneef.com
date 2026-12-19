import StoryLink from "../_components/story-link";
import { getAllPosts } from "@/lib/api";
import { pageMetadata } from "@/lib/metadata-helpers";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `Writing | ${SITENAME}`,
  description: "Essays, guides, research and build logs by Robin De Neef on marketing, data, AI and entrepreneurship.",
  path: "/blog/",
});

export default function Writing() {
  return (
    <section className="writing-index">
      <h1>Writing</h1>
      <p>What I’m building, what I’m learning, and the build logs that got me here.</p>
      <div className="writing-grid">
        {getAllPosts().map(post => <StoryLink key={post.slug} post={post} />)}
      </div>
    </section>
  );
}