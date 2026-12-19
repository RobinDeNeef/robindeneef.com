import { LINKS, track, withCampaign } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata-helpers";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `Work with me | ${SITENAME}`,
  description:
    "Robin De Neef is an AI operator and technical partner for marketing teams: connected data, AI-powered reporting, agents and internal tools.",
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

      <h2>What I can build with you</h2>
      <dl>
        <dt>Marketing data infrastructure</dt>
        <dd>Your ad platforms, web analytics and sales in one place, with definitions everyone trusts.</dd>
        <dt>Cross-channel intelligence and reporting</dt>
        <dd>Reports that write themselves, explain what changed and suggest what to look at next.</dd>
        <dt>Creative performance analysis</dt>
        <dd>Which ads work, what they have in common, and what’s worth testing next.</dd>
        <dt>AI agents and automations</dt>
        <dd>Custom helpers for the recurring work in your team, with a person in charge of the decisions.</dd>
        <dt>Dashboards and internal tools</dt>
        <dd>Small applications built around the way your team already works.</dd>
      </dl>

      <h2>Where Ad Prophet fits in</h2>
      <p>
        Ad Prophet is the venture I’m building around this work, starting with creative
        intelligence. If your main question is which ads to make next, start there.{" "}
        <a
          className={`text-link ${track("Ad Prophet click", { source: "Work with me" })}`}
          href={withCampaign(LINKS.adProphet, "work-with-me")}
        >
          Explore Ad Prophet ↗
        </a>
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
