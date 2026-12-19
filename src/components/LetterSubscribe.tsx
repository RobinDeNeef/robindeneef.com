"use client";

import { useId } from "react";
import { usePlausible } from "next-plausible";

const SUBSCRIBE_URL = "https://robindeneef.substack.com/subscribe";
const ARCHIVE_URL = "https://robindeneef.substack.com/archive";
const TITLE = "Notes from Ghent";
const DESCRIPTION =
  "I share the ads I’d test next and what I’m learning from building small internet businesses.";

/**
 * Substack blocks cross-origin signups, so this is a plain GET form: it opens
 * Substack's subscribe page with the email already filled in. The visitor
 * confirms there, which means "Signup" counts form submits, not subscribers.
 */
export default function LetterSubscribe({ className = "" }: { className?: string }) {
  const emailId = useId();
  const plausible = usePlausible();

  return (
    <section className={`letter-subscribe ${className}`}>
      <h2 className="letter-subscribe__headline">{TITLE}</h2>
      <p className="letter-subscribe__subline">{DESCRIPTION}</p>
      <form
        className="letter-subscribe__form"
        action={SUBSCRIBE_URL}
        method="get"
        target="_blank"
        rel="noopener"
        onSubmit={() => plausible("Signup")}
      >
        <label className="sr-only" htmlFor={emailId}>
          Email address
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
        />
        <button type="submit" className="cta">
          Get the next letter
        </button>
      </form>
      <a href={ARCHIVE_URL}>Past issues on Substack ↗</a>
    </section>
  );
}
