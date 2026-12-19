import ArticleCta from "@/app/_components/article-cta";
import DateFormatter from "@/app/_components/date-formatter";
import JsonLd from "@/app/_components/json-ld";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug, getRelatedPosts, showDraftPosts } from "@/lib/api";
import { SITENAME } from "@/lib/constants";
import { CONTENT_TYPES } from "@/lib/content";
import { pageMetadata, postOpenGraphImagePath } from "@/lib/metadata-helpers";
import markdownToHtml from "@/lib/markdownToHtml";
import { postData } from "@/lib/structured-data";

export default async function Post(props: Params) {
  const params = await props.params;
  const post = getPostBySlug(params.slug);

  if (!post || (post.draft === true && !showDraftPosts())) {
    return notFound();
  }

  const content = await markdownToHtml(post.content || "");
  const related = getRelatedPosts(post);

  return (
    <article className="article post">
      <JsonLd data={postData(post)} />
      <a href="/blog/">← Writing</a>
      <h1>{post.title}</h1>
      <p className="post-meta">
        By <a href="/about/" rel="author">{SITENAME}</a> · <DateFormatter dateString={post.date} />
        {post.updated && <> · Updated <DateFormatter dateString={post.updated} /></>}
        {" · "}{CONTENT_TYPES[post.type]}
        {post.series && <> in the {post.series} series</>}
      </p>
      <div className="post-body" dangerouslySetInnerHTML={{ __html: content }} />
      {post.cta && <ArticleCta cta={post.cta} slug={post.slug} />}
      {related.length > 0 && (
        <aside className="keep-reading" aria-labelledby="keep-reading">
          <h2 id="keep-reading">Keep reading</h2>
          <ul>
            {related.map((other) => (
              <li key={other.slug}><a href={`/blog/${other.slug}/`}>{other.title}</a></li>
            ))}
          </ul>
        </aside>
      )}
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

  return pageMetadata({
    title,
    description: post.excerpt,
    path: `/blog/${post.slug}/`,
    ogImage: postOpenGraphImagePath(post.slug),
    article: { published: post.date, updated: post.updated, tags: post.topics },
  });
}

export async function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}