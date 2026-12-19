import { pageMetadata } from "@/lib/metadata-helpers";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `About | ${SITENAME}`,
  description: "Robin De Neef builds small internet businesses from Ghent and runs AdProphet.",
  path: "/about/",
});

// DRAFT — Robin to review. Only facts already on the site are used here;
// add career specifics (roles, years, employers) yourself.
export default function About() {
  return (
    <section className="about">
      <h1>About me</h1>
      <p className="lead">
        I’m Robin. I build small internet businesses from Ghent, and I write down how they go:
        what works, what earns, and what I’d do differently.
      </p>

      <p>
        I come from engineering: cloud infrastructure, data pipelines, and a good number of
        hardware projects that never left my desk. Somewhere along the way I started working
        with marketing teams, and got interested in the gap between having data and knowing what
        to do with it.
      </p>

      <h2>What I’m building</h2>
      <p>
        <strong>Sobrino Studios</strong> is the company I founded to build and run a small
        portfolio of internet products.
      </p>
      <p>
        <strong>AdProphet</strong> is where most of my working hours go. I connect the ads people
        clicked with what they actually bought, then help creative teams decide which ad deserves
        another round of budget and what to test next.{" "}
        <a href="https://adprophet.xyz">Have a look at AdProphet ↗</a>
      </p>

      <h2>Building in public</h2>
      <p>
        I’ve been writing makerlogs here since 2020: a handheld built on a Raspberry Pi, a cloud
        security certification, a{" "}
        <a href="/blog/002-side-project-cemetery/">cemetery of side projects</a>, and the time I{" "}
        <a href="/blog/012-SEOopsy/">removed all my articles from Google</a> by accident. The
        newer ones are about the businesses. <a href="/blog/">Read all articles</a>.
      </p>

      <h2>Get in touch</h2>
      <p>
        Want to talk about ad creative, marketing data, or something you’re building? Message me on{" "}
        <a href="https://www.linkedin.com/in/robindeneef/">LinkedIn</a> or{" "}
        <a href="https://x.com/RobinDeNeef">X</a>. To get new letters when they go out, subscribe
        below.
      </p>
    </section>
  );
}
