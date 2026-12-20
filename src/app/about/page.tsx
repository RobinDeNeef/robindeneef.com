import JsonLd from "@/app/_components/json-ld";
import { LINKS, track, withCampaign } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata-helpers";
import { aboutData } from "@/lib/structured-data";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `About | ${SITENAME}`,
  description:
    "From data engineer to entrepreneur: how Robin De Neef came to build AI-powered marketing systems, Sobrino Studios and Ad Prophet from Ghent.",
  path: "/about/",
});

export default function About() {
  return (
    <section className="letter-page">
      <JsonLd data={aboutData()} />
      <h1>About me</h1>
      <p className="lead">
        I’m Robin, an entrepreneur in Ghent with a background in data engineering. I like building
        things with technology, and lately most of those things are for marketing teams.
      </p>

      <h2>How I got here</h2>
      <p>
        I started on the engineering side: software, data and a lot of Google Cloud. In 2022 I{" "}
        <a href="/blog/004-google-cloud-certified-security-engineer/">
          passed Google’s cloud security engineer exam
        </a>
        . In the evenings I soldered things together, started side projects and abandoned most of
        them.
      </p>
      <p>
        On the first of February 2023 I started working for myself full-time. That same day I{" "}
        <a href="/blog/013-setting-up-a-home-server/">broke my collarbone snowboarding</a>. I can
        recommend one of the two.
      </p>
      <p>
        Most of that work was for one company: I was the Data &amp; AI Lead at a D2C pet food brand
        while it grew from €1M to €60M in revenue. On the first of August 2025 I left to build my
        own business.
      </p>
      <p>
        Along the way my work moved closer and closer to marketing. Marketing teams rarely lack
        data. What’s missing is the step from a number on a dashboard to knowing what to do on
        Monday morning. That step is what I work on now, and AI has made a lot more of it possible.
      </p>

      <h2>What I’m building</h2>
      <p>
        <a href={withCampaign(LINKS.sobrino, "about")}>Sobrino Studios</a> is my company, and the
        studio I start new ventures from.
      </p>
      <p>
        <a
          className={`text-link ${track("Ad Prophet click", { source: "About" })}`}
          href={withCampaign(LINKS.adProphet, "about")}
        >
          Ad Prophet
        </a>{" "}
        is the main one. It began with creative intelligence: understanding which ads work, and why.
        I’m now growing it into broader marketing intelligence, from connected data to reporting and
        recommendations.
      </p>
      <p>
        I also work directly with marketing teams as their AI operator.{" "}
        <a href="/work-with-me/">Here’s what that looks like</a>.
      </p>

      <h2>Away from the dashboards</h2>
      <p>
        I have a weakness for hardware. I’ve built{" "}
        <a href="/blog/002-hardware-pigrrl/">a handheld console from a Raspberry Pi</a>,{" "}
        <a href="/blog/003-build-a-lamp/">a lamp that runs on my own home automation</a>, and I’ve
        tried to bring a{" "}
        <a href="/blog/010-powerglove-update-quaternions/">Nintendo Power Glove</a> back to life.
        That’s the one I’m holding in the photo.
      </p>
      <p>
        Plenty of my ideas didn’t make it. They have{" "}
        <a href="/blog/002-side-project-cemetery/">their own cemetery</a>. I also once tried to
        reach <a href="/escape-velocity/">escape velocity</a> with small digital products, and made
        €22.21.
      </p>

      <h2>Say hello</h2>
      <p>
        I’m easiest to reach on <a href={LINKS.linkedin}>LinkedIn</a>. If you’d rather read along
        first, my letters are below.
      </p>
    </section>
  );
}
