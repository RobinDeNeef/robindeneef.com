import ArticleCard from "./ArticleCard";
import Block from "./Block";
import BlockWithIcon from "./BlockWithIcon";
import { FiArrowRight } from 'react-icons/fi';
import { SiGithub, SiLinkedin, SiX } from 'react-icons/si';
import BlockHeader from "@/components/BlockHeader";
import BlockEscapeVelocity from "@/components/BlockEscapeVelocity";


const BentoGrid = ({ posts }) => {
  return (
    <div className="px-4 md:py-12 text-zinc-50">
      <div className="mx-auto grid max-w-4xl grid-flow-dense grid-cols-12 gap-4 lg:max-w-screen-lg">
        <BlockHeader />
        <SocialBlock />
        <BlockEscapeVelocity />
        <BlockWithIcon
          title={"Newsletter"}
          icon={"📨"}
          tagLine={"Monthly musings in your mailbox"}
          callToAction="Subscribe"
          url="https://robindeneef.substack.com/"
        />
        {/* <BlockWithIcon
          title={"Projects"}
          icon={"🚀"}
          tagLine={"Check out my latest projects"}
          callToAction="View Projects"
        /> */}
        <BlockWithIcon
          title={"Fullstack Almanac"}
          icon={"📖"}
          tagLine={"A Tech Blog"}
          callToAction="Check it out!"
          url="https://fullstackalmanac.com"
        />
        <BlockWithIcon
          title={"SobrinoStudios"}
          icon={"💼"}
          tagLine={"Sobrino Studios"}
          callToAction="Let's work together!"
          url="https://sobrinostudios.com"
        />
        <Block className={"col-span-12"}>
          <h2 className="text-2xl font-bold ml-5">Articles</h2>
          <div className="mx-auto mt-2 mb-4 grid max-w-2xl grid-cols-1 gap-x-4 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {posts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
          <a
            href="/blog"
            className="flex items-center gap-1 text-emerald-400 hover:underline"
          >
            Read more <FiArrowRight />
          </a>
        </Block>
      </div>
    </div>
  );
};




const SocialBlock = () => {
  return <>
    <Block
      whileHover={{ scale: 1.1, rotate: "2.5deg" }}
      className="col-span-3 md:col-span-6 bg-zinc-800 md:col-span-3">
      <a
        href="https://github.com/RobinDeNeef"
        aria-label="GitHub profile"
        className="grid h-full place-content-center text-3xl text-white"
      >
        <SiGithub />
      </a>
    </Block>
    <Block
      whileHover={{ scale: 1.1, rotate: "2.5deg" }}
      className="col-span-3 md:col-span-6 bg-blue-500 md:col-span-3">
      <a
        href="https://x.com/RobinDeNeef"
        aria-label="X (Twitter) profile"
        className="grid h-full place-content-center text-3xl text-white"
      >
        <SiX />
      </a>
    </Block>

    <Block
      whileHover={{ scale: 1.1, rotate: "2.5deg" }}
      className="col-span-3 md:col-span-6 bg-blue-800 md:col-span-3">
      <a
        href="https://www.linkedin.com/in/robindeneef/"
        aria-label="LinkedIn profile"
        className="grid h-full place-content-center text-3xl text-white"
      >
        <SiLinkedin />
      </a>
    </Block>
    <Block
      whileHover={{ scale: 1.1, rotate: "2.5deg" }}
      className="col-span-3 md:col-span-6 bg-orange-200 md:col-span-3">
      <a
        href="https://robindeneef.substack.com/"
        aria-label="Substack newsletter"
        className="grid h-full place-content-center text-3xl text-black drop-shadow-md text-center"
      >
        👋
        {/* <span className="hidden md:block text-sm">Lets Talk!</span> */}
      </a>
    </Block>
  </>
}

export default BentoGrid;