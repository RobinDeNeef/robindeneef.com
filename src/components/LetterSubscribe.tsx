"use client";

import { FormEvent, useId, useState } from "react";
import { usePlausible } from "next-plausible";
import SubstackSubscribe from "@/components/SubstackSubscribe";

const SUBSTACK_FREE_API = "https://robindeneef.substack.com/api/v1/free";
const ARCHIVE_URL = "https://robindeneef.substack.com/archive";
const TITLE = "Notes from Ghent";
const DESCRIPTION =
  "I share the ads I’d test next and what I’m learning from building small internet businesses.";

type State = "idle" | "submitting" | "success" | "fallback";

export default function LetterSubscribe({ className = "" }: { className?: string }) {
  const [state, setState] = useState<State>("idle");
  const [email, setEmail] = useState("");
  const emailId = useId();
  const plausible = usePlausible();

  async function tryJsonSignup(address: string): Promise<boolean> {
    try {
      const res = await fetch(SUBSTACK_FREE_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: address }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || state === "submitting") return;

    setState("submitting");
    const ok = await tryJsonSignup(trimmed);

    if (ok) {
      plausible("Signup");
      setState("success");
      return;
    }
    setState("fallback");
  }

  if (state === "success") {
    return (
      <section className={`letter-subscribe letter-subscribe--success ${className}`} aria-live="polite">
        <p className="letter-subscribe__headline">You&apos;re on the list.</p>
        <p className="letter-subscribe__subline">
          Check your inbox to confirm — then the next letter lands there.
        </p>
        <a href={ARCHIVE_URL}>Past issues on Substack ↗</a>
      </section>
    );
  }

  if (state === "fallback") {
    return (
      <section className={`letter-subscribe letter-subscribe--embed ${className}`}>
        <h2 className="letter-subscribe__headline">{TITLE}</h2>
        <p className="letter-subscribe__subline">{DESCRIPTION}</p>
        <SubstackSubscribe />
        <a href="https://robindeneef.substack.com/subscribe">Subscribe on Substack ↗</a><br />
        <a href={ARCHIVE_URL}>Past issues on Substack ↗</a>
      </section>
    );
  }

  return (
    <section className={`letter-subscribe ${className}`}>
      <h2 className="letter-subscribe__headline">{TITLE}</h2>
      <p className="letter-subscribe__subline">{DESCRIPTION}</p>
      <form className="letter-subscribe__form" onSubmit={onSubmit}>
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
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={state === "submitting"}
        />
        <button type="submit" className="cta" disabled={state === "submitting"}>
          {state === "submitting" ? "Sending…" : "Get the next letter"}
        </button>
      </form>
      <a href={ARCHIVE_URL}>Past issues on Substack ↗</a>
    </section>
  );
}