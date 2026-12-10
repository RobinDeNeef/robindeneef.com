import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug, showDraftPosts } from "@/lib/api";
import { SITENAME } from "@/lib/constants";
import { pageMetadata, postOpenGraphImagePath } from "@/lib/metadata-helpers";
import markdownToHtml from "@/lib/markdownToHtml";
import LetterSubscribe from "@/components/LetterSubscribe";

export default async function Post(props: Params) {
  const params = await props.params;
  const post = getPostBySlug(params.slug);

  if (!post || (post.draft === true && !showDraftPosts())) {
    return notFound();
  }

  const content = await markdownToHtml(post.content || "");

  return (
    <article className="article">
      <a href="/blog/">← Writing</a>
      <h1>{post.title}</h1>
      <time dateTime={post.date}>{post.date.slice(0, 10)}</time>
      <div className="post-body" dangerouslySetInnerHTML={{ __html: content }} />
      <footer className="letter-footer">
        <LetterSubscribe />
      </footer>
    </article>
  );
}

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata(props: Params): Promise<Metadata> {
  const params = await props.params;
  const post = getPostBySlug(params.slug);
  if (!post || (post.draft === true && !showDraftPosts())) {
    return notFound();
  }

  const title = `${post.title} | ${SITENAME}`;
  const description = post.excerpt?.slice(0, 160) || post.title;

  return pageMetadata({
    title,
    description,
    path: `/blog/${post.slug}/`,
    ogImage: postOpenGraphImagePath(post.slug),
  });
}

export async function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}