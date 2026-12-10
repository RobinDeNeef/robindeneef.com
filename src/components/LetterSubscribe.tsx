"use client";

import { FormEvent, useRef, useState } from "react";
import { usePlausible } from "next-plausible";
import SubstackSubscribe from "@/components/SubstackSubscribe";

const SUBSTACK_FREE_API = "https://robindeneef.substack.com/api/v1/free";
const ARCHIVE_URL = "https://robindeneef.substack.com/archive";

type State = "idle" | "submitting" | "success" | "fallback";

export default function LetterSubscribe({ className = "" }: { className?: string }) {
  const [state, setState] = useState<State>("idle");
  const [email, setEmail] = useState("");
  const iframeRef = useRef<HTMLIFrameElement>(null);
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

  function tryFormPostSignup(address: string): Promise<boolean> {
    return new Promise((resolve) => {
      const iframe = iframeRef.current;
      if (!iframe) {
        resolve(false);
        return;
      }

      const form = document.createElement("form");
      form.method = "POST";
      form.action = SUBSTACK_FREE_API;
      form.target = iframe.name;
      form.style.display = "none";

      const input = document.createElement("input");
      input.type = "hidden";
      input.name = "email";
      input.value = address;
      form.appendChild(input);

      const onLoad = () => {
        iframe.removeEventListener("load", onLoad);
        form.remove();
        resolve(true);
      };
      iframe.addEventListener("load", onLoad);
      document.body.appendChild(form);
      form.submit();
      window.setTimeout(() => {
        iframe.removeEventListener("load", onLoad);
        if (form.parentNode) form.remove();
        resolve(true);
      }, 4000);
    });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || state === "submitting") return;

    setState("submitting");
    const ok =
      (await tryJsonSignup(trimmed)) || (await tryFormPostSignup(trimmed));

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
        <a href={ARCHIVE_URL}>Read past letters</a>
      </section>
    );
  }

  if (state === "fallback") {
    return (
      <section className={`letter-subscribe letter-subscribe--embed ${className}`}>
        <h2 className="letter-subscribe__headline">Letters from Robin</h2>
        <p className="letter-subscribe__subline">
          I write about the ads I&apos;d test next and the small businesses I&apos;m building in
          Ghent.
        </p>
        <SubstackSubscribe />
        <a href={ARCHIVE_URL}>Read past letters</a>
      </section>
    );
  }

  return (
    <section className={`letter-subscribe ${className}`}>
      <iframe
        ref={iframeRef}
        name="substack-signup-hidden"
        title="Substack signup"
        className="letter-subscribe__hidden-frame"
        tabIndex={-1}
        aria-hidden
      />
      <h2 className="letter-subscribe__headline">Letters from Robin</h2>
      <p className="letter-subscribe__subline">
        I write about the ads I&apos;d test next and the small businesses I&apos;m building in
        Ghent.
      </p>
      <form className="letter-subscribe__form" onSubmit={onSubmit} noValidate>
        <label className="sr-only" htmlFor="letter-email">
          Email address
        </label>
        <input
          id="letter-email"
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
      <a href={ARCHIVE_URL}>Read past letters</a>
    </section>
  );
}