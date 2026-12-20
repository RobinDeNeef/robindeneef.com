# robindeneef.com

Robin De Neef's personal site: writing first, with a quiet route to Ad Prophet and working together.
Next.js static export, hosted on Cloudflare Pages. Every branch gets its own preview.

```bash
pnpm dev                    # local site
SHOW_DRAFTS=1 pnpm dev      # including drafts
pnpm build                  # static site in out/
```

## Publish an article

Add `_posts/my-slug.mdx`. The file name becomes the URL (`/blog/my-slug/`), so don't rename it later.

```yaml
---
title: "Your GA4 export has no sessions table"
date: "2026-12-10T09:00:00+01:00"
excerpt: "One or two sentences, up to about 155 characters."  # cards, Google, RSS
type: guide
topics: ["Data engineering", "Marketing intelligence"]
draft: true                  # remove or set to false to publish

# Optional
lastmod: "2027-01-15"        # shows "Updated" when it's later than date
featured: 1                  # homepage: lowest numbers first, two are shown
featuredImage: "/images/..."
series: Makerlog
related: ["012-SEOopsy"]     # otherwise picked by shared topics
cta: adprophet               # or discuss, subscribe, or your own:
# cta: { text: "...", label: "...", href: "https://..." }
---
```

- **Types:** `essay`, `guide`, `research`, `field-note`, `build-log`, `case-study`, `tool`
- **Topics and reusable CTAs:** listed in `src/lib/content.ts`. Add new ones there.
- The build stops with a clear message if a type, topic, CTA or related post doesn't exist.

## Where things live

| What | Where |
|---|---|
| Pages | `src/app/` |
| Styles | `src/app/letter.css` |
| External links, campaign tags, click tracking | `src/lib/links.ts` |
| Person and Article structured data | `src/lib/structured-data.ts` |
| Newsletter form (the only one) | `src/components/LetterSubscribe.tsx` |
| Cloudflare headers | `public/_headers` |

## Analytics

Plausible, without cookies. These events need a matching custom-event goal in Plausible:
`Signup` (form sent, not a confirmed subscriber), `Ad Prophet click`, `Enquiry click`, `Article CTA`.
Links to Ad Prophet and Sobrino Studios carry `utm_source=robindeneef.com`.
