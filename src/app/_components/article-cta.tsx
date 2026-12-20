import type { Cta } from "@/lib/content";
import { track, withCampaign } from "@/lib/links";

/** The optional next step under an article. Set with `cta` in front matter. */
export default function ArticleCta({ cta, slug }: { cta: Cta; slug: string }) {
  const external = /^https?:/.test(cta.href);
  return (
    <p className="article-cta">
      {cta.text}{" "}
      <a
        className={`text-link ${track("Article CTA", { article: slug, cta: cta.label })}`}
        href={withCampaign(cta.href, slug)}
      >
        {cta.label} {external ? "↗" : "→"}
      </a>
    </p>
  );
}
