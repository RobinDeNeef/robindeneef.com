import LetterSubscribe from "@/components/LetterSubscribe";
import { LINKS } from "@/lib/links";

export default function SiteFooter() {
  return <footer className="site-footer">
    <LetterSubscribe />
    <div className="footer-links">
      <strong>Robin De Neef · Ghent</strong>
      <a href={LINKS.linkedin}>LinkedIn ↗</a>
      <a href={LINKS.substack}>Substack ↗</a>
      <a href="/rss.xml">RSS</a>
      <a href="/work-with-me/#contact">Contact</a>
    </div>
  </footer>;
}
