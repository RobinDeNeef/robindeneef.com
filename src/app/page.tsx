import Navigation from "@/components/Navigation";
import BentoGrid from "@/components/BentoGrid";
import { getAllPosts } from "@/lib/api";
import Footer from "@/components/Footer";
import SubstackSubscribe from "@/components/SubstackSubscribe";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div>
      <Navigation />

      <main className="">
        <BentoGrid posts={posts}/>
        <section className="mx-auto max-w-screen-lg px-4 pb-12 flex flex-col items-center">
          <h2 className="text-xl font-semibold text-zinc-100 mb-4">Newsletter</h2>
          <SubstackSubscribe />
        </section>
      </main>
      <Footer />
    </div>
  );
}

