import Image from "next/image";
import Portrait from "./_components/portrait";
import LetterSubscribe from "@/components/LetterSubscribe";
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
            I’m an entrepreneur in Ghent. At AdProphet, I help brands figure out which ads are worth
            making next.
          </p>
          <p>
            I also build small businesses. The question I keep coming back to is what would still
            earn if I took a week off. That’s what I write about here.
          </p>
          <LetterSubscribe className="intro-subscribe" />
        </div>
        <div className="portrait">
          <Portrait />
        </div>
      </section>
      <div className="lower">
        <section id="writing">
          <h2>From the archive</h2>
          <a className="story" href="/blog/003-build-a-lamp/">
            <Image
              className="story-thumb"
              src="/images/makerlog/003-build-a-lamp.jpeg"
              alt="SleepyLight lamp build"
              width={80}
              height={80}
            />
            <div>
              <small>Makerlog · January 2022</small>
              <h3>Building SleepyLight</h3>
            </div>
          </a>
          <a className="story" href="/blog/002-side-project-cemetery/">
            <div>
              <small>Makerlog</small>
              <h3>The side-project cemetery</h3>
            </div>
          </a>
          <a href="/blog/">Browse all writing →</a>
        </section>
        <section id="work" className="work">
          <h2>AdProphet</h2>
          <p>
            If you run ads for a consumer brand, this is where I do my client work. I look at what
            people bought after clicking an ad and help your team decide what to test next.
          </p>
          <a href="https://adprophet.xyz">Visit AdProphet ↗</a>
        </section>
      </div>
    </>
  );
}