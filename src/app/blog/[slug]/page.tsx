import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/api";
import { SITENAME } from "@/lib/constants";
import markdownToHtml from "@/lib/markdownToHtml";
export default async function Post(props: Params) {
  const params = await props.params;
  const post = getPostBySlug(params.slug);

  if (!post) {
    return notFound();
  }

  const content = await markdownToHtml(post.content || "");

  return (
    <article className="article">
      <a href="/blog/">← Writing</a>
      <h1>{post.title}</h1>
      <time dateTime={post.date}>{post.date.slice(0,10)}</time>
      <div dangerouslySetInnerHTML={{__html: content}} />
      <footer className="letter-footer"><a href="https://robindeneef.substack.com/subscribe">Get my next letter ↗</a></footer>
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
  if (!post) {
    return notFound();
  }

  const title = `${post.title} | ${SITENAME}`;

  return {
    title,
    openGraph: {
      title,
      images: [post.featuredImage ],
      // images: [post.ogImage.url],
    },
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}
