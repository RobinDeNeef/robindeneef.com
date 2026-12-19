import { SiLinkedin, SiX } from "react-icons/si";
import StoryLink from "./_components/story-link";
import { getPostBySlug } from "@/lib/api";
import Portrait from "./_components/portrait";
import SubscribeDialog from "@/components/SubscribeDialog";
import { pageMetadata } from "@/lib/metadata-helpers";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `${SITENAME} — entrepreneur in Ghent`,
  path: "/",
});

export default function Home() {
  return (
    <>
      <section className="intro">
        <div>
          <h1>Hi, I’m Robin.</h1>
          <p>
            I build small internet businesses from Ghent. At{" "}
            <a className="brand-mark" href="#work">AdProphet</a>, I help brands use
            their ad data to decide what to make next.
          </p>
          <p>Here I write about the experiments I run, what they earn, and what I’d do differently.</p>
          <div className="actions">
            <SubscribeDialog />
            <a href="/blog/">Browse the articles →</a>
          </div>
        </div>
        <div className="portrait">
          <Portrait />
          <div className="portrait-socials" aria-label="Social profiles" role="group">
            <a href="https://www.linkedin.com/in/robindeneef/" aria-label="LinkedIn">
              <SiLinkedin aria-hidden="true" size={18} />
            </a>
            <a href="https://x.com/RobinDeNeef" aria-label="X">
              <SiX aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>
      <div className="lower">
        <section id="writing">
          <h2>From the archive</h2>
          <div className="archive-picks">
            {["003-build-a-lamp", "002-side-project-cemetery"].map(slug =>
              <StoryLink key={slug} post={getPostBySlug(slug)} />)}
          </div>
          <a href="/blog/">All articles →</a>
        </section>
        <section id="work" className="work">
          <h2>AdProphet</h2>
          <div className="work-panel">
            <p>
              Which ad deserves another round of budget? I connect the ads people clicked with what they bought, then help your creative team plan its next test.
            </p>
            <a className="cta" href="https://adprophet.io">Work with me at AdProphet ↗</a>
          </div>
        </section>
      </div>
    </>
  );
}