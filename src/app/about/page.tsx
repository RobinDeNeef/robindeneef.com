import JsonLd from "@/app/_components/json-ld";
import { LINKS, track, withCampaign } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata-helpers";
import { aboutData } from "@/lib/structured-data";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `About | ${SITENAME}`,
  description:
    "How Robin De Neef went from cybersecurity and AI at ML6 to Just Russel, and now builds Sobrino Studios and Ad Prophet from Ghent, Belgium.",
  path: "/about/",
});

export default function About() {
  return (
    <section className="letter-page">
      <JsonLd data={aboutData()} />
      <h1>About me</h1>
      <p className="lead">
        I’m Robin, an entrepreneur from Ghent, Belgium. I went from cybersecurity to AI to
        marketing, and now I build my own business where the last two meet.
      </p>

      <h2>How I got here</h2>
      <p>
        I studied cybersecurity. In 2019 I got my first job at ML6, a Belgian AI agency, so I was
        working in AI before it was cool.
      </p>
      <p>
        Then I quit, and not long after, ChatGPT launched. Great timing. I was still working out my
        notice, and in those last two months I could already see it changing the work around me.
      </p>
      <p>
        On the first of February 2023 I went full-time freelance. On that very first day I broke my
        collarbone snowboarding.
      </p>
      <p>
        Next I became Data &amp; AI Lead at Just Russel, a Belgian pet food brand. I helped them grow
        from €1 million to €40 million in revenue, and we won the Deloitte Award for Excellence in
        Data &amp; MarTech. So much of that work was about marketing that it became my specialty.
      </p>
      <p>On the first of August 2025 I left to build more of my own business.</p>

      <h2>What I’m building</h2>
      <p>
        <a href={withCampaign(LINKS.sobrino, "about")}>Sobrino Studios</a> is my company, and the
        home for everything I build.
      </p>
      <p>
        One of the first things is{" "}
        <a
          className={`text-link ${track("Ad Prophet click", { source: "About" })}`}
          href={withCampaign(LINKS.adProphet, "about")}
        >
          Ad Prophet
        </a>
        . I help brands understand which ads work and why, keep an eye on their competitors, and make
        more profitable ads.
      </p>
      <p>
        Want help with your marketing data or AI? <a href="/work-with-me/">Here’s how I work</a>.
      </p>

      <h2>Away from the keyboard</h2>
      <p>
        I like to tinker with technology, from hardware to software. That’s a Nintendo Power Glove
        I’m holding in the photo.
      </p>
      <p>
        I have plenty of ideas, and plenty that didn’t make it. Those have{" "}
        <a href="/blog/002-side-project-cemetery/">their own cemetery</a>.
      </p>

      <h2>Say hello</h2>
      <p>
        I’m easiest to reach on <a href={LINKS.linkedin}>LinkedIn</a>. If you’d rather read along
        first, my letters are below.
      </p>
    </section>
  );
}
