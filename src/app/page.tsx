import { SiLinkedin, SiX } from "react-icons/si";
import StoryLink from "./_components/story-link";
import JsonLd from "./_components/json-ld";
import Portrait from "./_components/portrait";
import { getSelectedPosts } from "@/lib/api";
import { LINKS } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata-helpers";
import { homeData } from "@/lib/structured-data";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `${SITENAME} | AI and data for marketing teams, Belgium`,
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
            I’m a data engineer turned entrepreneur from Belgium. I help marketing teams make better
            decisions with their data, hand off repetitive work and get real use out of AI.
          </p>
          <p>
            Right now I’m building <a className="brand-mark" href="#work">Ad Prophet</a>, the tool I
            wanted back when I had to decide which ads to scale: it shows you which ads make money,
            and why.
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
              <p className="tagline">Know which ads work, and what to make next.</p>
              <p>
                You spend a lot on ads, but which ones bring in money, and why? Ad Prophet looks at
                your ads and your competitors’ ads to find out.
              </p>
              <p>You get clear ideas for your next ads, based on what already works.</p>
            </div>
            <a className="text-link" href="/work-with-me/">See how I work with teams</a>
          </div>
        </section>
      </div>
    </>
  );
}
