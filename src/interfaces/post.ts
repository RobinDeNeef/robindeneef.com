import { type Author } from "./author";
import type { ContentType, Cta, Topic } from "@/lib/content";

export type Post = {
  slug: string;
  title: string;
  date: string;
  draft?: boolean;
  featuredImage: string;
  author: Author;
  /** Short description: cards, search results, RSS. */
  excerpt: string;
  ogImage: {
    url: string;
  };
  content: string;
  preview?: boolean;
  type: ContentType;
  topics: Topic[];
  /** Homepage position: 1 comes first. Leave out for posts that aren't featured. */
  featured?: number;
  series?: string;
  /** Slugs to suggest at the end. Falls back to posts that share topics. */
  related?: string[];
  cta?: Cta;
  /** Set only when `lastmod` is a later day than `date`. */
  updated?: string;
};
