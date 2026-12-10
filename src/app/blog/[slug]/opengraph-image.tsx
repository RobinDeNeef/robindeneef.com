import { ImageResponse } from "next/og";
import { getPostBySlug, getAllPosts } from "@/lib/api";

export const dynamic = "force-static";

export const alt = "Blog post";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const title = post?.title ?? "Writing";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "#faf9f2",
          color: "#25382e",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 22, color: "#9a552b", fontFamily: "Arial, sans-serif" }}>
          Robin De Neef
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 52,
            letterSpacing: "-0.04em",
            lineHeight: 1.08,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 8,
            background: "#294637",
          }}
        />
      </div>
    ),
    { ...size }
  );
}