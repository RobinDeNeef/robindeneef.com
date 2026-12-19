import LetterSubscribe from "@/components/LetterSubscribe";

export default function SiteFooter() {
  return <footer className="site-footer">
    <LetterSubscribe />
    <div className="footer-links">
      <strong>Robin De Neef · Ghent</strong>
      <a href="https://www.linkedin.com/in/robindeneef/">LinkedIn ↗</a>
      <a href="/blog/">Articles</a>
      <a href="/about/">About</a>
      <a href="/rss.xml">RSS</a>
    </div>
  </footer>;
}
