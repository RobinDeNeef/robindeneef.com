import { SITE_URL } from "./constants";

export const LINKS = {
  linkedin: "https://www.linkedin.com/in/robindeneef/",
  x: "https://x.com/RobinDeNeef",
  github: "https://github.com/RobinDeNeef",
  substack: "https://robindeneef.substack.com/",
  substackArchive: "https://robindeneef.substack.com/archive",
  substackSubscribe: "https://robindeneef.substack.com/subscribe",
  booking: "https://stan.store/robindeneef/p/30-minute-meeting",
  adProphet: "https://adprophet.io/",
  sobrino: "https://sobrinostudios.com/",
};

/** Tags links to my own businesses, so their analytics can tell where a visit came from. */
export function withCampaign(href: string, campaign: string) {
  const url = new URL(href, SITE_URL);
  const own = [LINKS.adProphet, LINKS.sobrino].some((l) => new URL(l).host === url.host);
  if (!own) return href;
  url.searchParams.set("utm_source", "robindeneef.com");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", campaign);
  return url.toString();
}

/**
 * Class names Plausible's tagged-events script listens for. Works on plain
 * links in static HTML; each event name needs a matching goal in Plausible.
 */
export function track(event: string, props: Record<string, string> = {}) {
  const enc = (s: string) => s.trim().replace(/\s+/g, "+");
  return [
    `plausible-event-name=${enc(event)}`,
    ...Object.entries(props).map(([k, v]) => `plausible-event-${k}=${enc(v)}`),
  ].join(" ");
}
