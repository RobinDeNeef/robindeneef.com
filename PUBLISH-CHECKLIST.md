# Publish checklist (Robin only)

- [ ] Rewrite **DRAFT** strings in `src/lib/constants.ts`: `SITE_DESCRIPTION`, `HOME_TAGLINE` (used in default SEO until you replace them).
- [ ] Set real numbers in `src/data/escape-velocity.ts` (`revenueMonthly`, `totalRevenue`, `appsLaunched`, `updated`) or leave “coming soon” if intentional.
- [ ] Merge stack: **PR #4** (`fix/minimum-relaunch`) first, then **PR #5** (`redesign/personal-letter`).
- [ ] Skim homepage intro + post footers: inline signup copy is fixed; body copy on home is yours to tune.
- [ ] Confirm Substack: submit the inline form once on preview and complete the confirm email.
- [ ] Add Plausible goal **Signup** (custom event) in the Plausible dashboard if not already there.

## Launch letters

Fill every `[ROBIN …]` line in `_posts/009-ten-clicks.mdx` and `_posts/010-i-hired-a-raccoon.mdx`, set `draft: false`, then merge this content PR after **#5**.