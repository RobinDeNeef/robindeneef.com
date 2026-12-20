import { SiLinkedin, SiX } from "react-icons/si";
import StoryLink from "./_components/story-link";
import JsonLd from "./_components/json-ld";
import Portrait from "./_components/portrait";
import { getSelectedPosts } from "@/lib/api";
import { LINKS, track, withCampaign } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata-helpers";
import { homeData } from "@/lib/structured-data";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `${SITENAME} — building with technology, marketing and AI`,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={homeData()} />
      <section className="intro">
        <div>
          <h1>Hi, I’m Robin.</h1>
          <p>
            I’m a data engineer turned entrepreneur. I help marketing teams turn their data into
            better decisions, automate repetitive work and put AI to practical use.
          </p>
          <p>
            I’m also building <a className="brand-mark" href="#work">Ad Prophet</a>, to help brands
            get more revenue out of their ad spend.
          </p>
          <p>
            Here I share ideas, experiments and lessons from where marketing, technology and
            entrepreneurship meet.
          </p>
          <div className="actions">
            <a className="cta" href="/work-with-me/">See how I can help</a>
            <a href="#letter-email">Get my next letter</a>
          </div>
        </div>
        <div className="portrait">
          <Portrait />
          <div className="portrait-socials" aria-label="Social profiles" role="group">
            <a href={LINKS.linkedin} aria-label="LinkedIn">
              <SiLinkedin aria-hidden="true" size={18} />
            </a>
            <a href={LINKS.x} aria-label="X">
              <SiX aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>
      <div className="lower">
        <section id="writing">
          <h2>Selected writing</h2>
          <div className="archive-picks">
            {getSelectedPosts(2).map((post) => <StoryLink key={post.slug} post={post} />)}
          </div>
          <a href="/blog/">All writing →</a>
        </section>
        <section id="work" className="work">
          <h2>Currently building</h2>
          <div className="work-panel">
            <div>
              <h3>Ad Prophet</h3>
              <p className="tagline">Building more intelligent marketing teams.</p>
              <p>
                I connect marketing data, build AI-powered intelligence systems and help marketing
                teams turn information into action.
              </p>
              <p>
                From understanding which ads work to automating cross-channel reporting and
                recommendations.
              </p>
            </div>
            <a
              className={`text-link ${track("Ad Prophet click", { source: "Homepage" })}`}
              href={withCampaign(LINKS.adProphet, "homepage")}
            >
              Explore Ad Prophet ↗
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
