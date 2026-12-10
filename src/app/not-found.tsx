import Link from "next/link";

export default function NotFound() {
  return (
    <section className="article">
      <h1>Page not found</h1>
      <p>That link doesn&apos;t go anywhere on this site. Try the writing archive or head home.</p>
      <p>
        <Link href="/">Home</Link>
        {" · "}
        <Link href="/blog/">Writing</Link>
      </p>
    </section>
  );
}