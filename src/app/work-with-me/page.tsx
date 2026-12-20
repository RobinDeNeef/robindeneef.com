import { LINKS, track } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata-helpers";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `AI operator for marketing teams in Belgium | ${SITENAME}`,
  description:
    "Robin De Neef is an AI operator for marketing teams, based in Ghent. Weekly reporting, ad creative analysis and tracking, built for you and kept running.",
  path: "/work-with-me/",
});

export default function WorkWithMe() {
  return (
    <section className="letter-page">
      <h1>Work with me</h1>
      <p className="lead">
        I’m an AI operator and technical partner for marketing teams. I connect your data, build the
        systems on top of it, and help your team use them.
      </p>
      <p>
        I come from data engineering, so I start with the plumbing. AI is only as useful as the data
        it can reach and the decision it’s meant to support.
      </p>

      <h2>You might recognise this</h2>
      <ul>
        <li>Your marketing data lives in five places, and none of them agree.</li>
        <li>Someone spends hours every week copying numbers into a report.</li>
        <li>The dashboard shows what happened, but nobody knows what to do next.</li>
        <li>Good people lose their time to repetitive work between tools.</li>
        <li>You’ve tried AI, but it never became part of how the team works.</li>
        <li>You need a tool that doesn’t exist yet, and have nobody to build it.</li>
      </ul>

      <h2>How we’d work together</h2>
      <h3>1. Find the bottleneck</h3>
      <p>
        I look at your data, your reports and where your team loses time. You get a short list of
        what to fix first.
      </p>
      <h3>2. Fix one thing</h3>
      <p>I build it with your team, for a fixed price.</p>
      <h3>3. Keep it running</h3>
      <p>
        Data sources break and questions change. For a fixed monthly fee I check the output, repair
        what breaks and keep improving it.
      </p>

      <h2>What I can look after for you</h2>
      <dl>
        <dt>Your weekly report</dt>
        <dd>What changed, why, and what to do next.</dd>
        <dt>Your creative analysis</dt>
        <dd>Which ads work, what they have in common, and briefs for the next ones.</dd>
        <dt>Your tracking and product feed</dt>
        <dd>A warning when something breaks, and the fix.</dd>
      </dl>
      <p>
        AI does much of the recurring work. I check it, and your team makes the decisions.
      </p>

      <h2 id="contact">Start a conversation</h2>
      <p>
        Pick a time for a 30-minute call. Tell me what your team is trying to do and where it gets
        stuck, and if I’m not the right person I’ll say so.
      </p>
      <p>
        <a className={`cta ${track("Enquiry click", { method: "Booking" })}`} href={LINKS.booking}>
          Book a 30-minute call ↗
        </a>
      </p>
      <p>
        Rather write first?{" "}
        <a className={`text-link ${track("Enquiry click", { method: "LinkedIn" })}`} href={LINKS.linkedin}>
          Message me on LinkedIn ↗
        </a>
      </p>
    </section>
  );
}
