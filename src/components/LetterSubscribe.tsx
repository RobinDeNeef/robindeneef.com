"use client";

import { usePlausible } from "next-plausible";

import { LINKS } from "@/lib/links";

const TITLE = "Letters from Robin";
const DESCRIPTION =
  "Practical ideas, experiments and lessons from building businesses at the intersection of marketing, data and AI.";

/**
 * Substack blocks cross-origin signups, so this is a plain GET form: it opens
 * Substack's subscribe page with the email already filled in. The visitor
 * confirms there, which means "Signup" counts form submits, not subscribers.
 *
 * This is the site's only signup form. It sits in the footer of every page;
 * link to #letter-email to send someone to it.
 */
export default function LetterSubscribe({ className = "" }: { className?: string }) {
  const plausible = usePlausible();

  return (
    <section className={`letter-subscribe ${className}`}>
      <h2 className="letter-subscribe__headline">{TITLE}</h2>
      <p className="letter-subscribe__subline">{DESCRIPTION}</p>
      <form
        className="letter-subscribe__form"
        action={LINKS.substackSubscribe}
        method="get"
        target="_blank"
        rel="noopener"
        onSubmit={() => plausible("Signup")}
      >
        <label className="sr-only" htmlFor="letter-email">
          Email address
        </label>
        <input type="hidden" name="utm_source" value="robindeneef.com" />
        <input
          id="letter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
        />
        <button type="submit" className="cta">
          Get my next letter
        </button>
      </form>
      <a href={LINKS.substackArchive}>Previous letters on Substack ↗</a>
    </section>
  );
}
