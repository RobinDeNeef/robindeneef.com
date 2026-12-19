import type { Post } from "@/interfaces/post";
import { CONTENT_TYPES } from "@/lib/content";
import DateFormatter from "./date-formatter";

export default function StoryLink({ post }: { post: Post }) {
  return (
    <a className="story" href={`/blog/${post.slug}/`}>
      {post.featuredImage && (
        <img className="story-cover" loading="lazy" src={post.featuredImage} alt="" />
      )}
      <div className="story-copy">
        <small>{CONTENT_TYPES[post.type]} · <DateFormatter dateString={post.date} /></small>
        <h3>{post.title}</h3>
        {post.excerpt && <p>{post.excerpt}</p>}
      </div>
    </a>
  );
}
