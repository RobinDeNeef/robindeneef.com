import React from 'react';
import * as motion from "motion/react-client";
import Navigation from '@/components/Navigation';
import { LuChevronDown, LuZap, LuMail, LuTrendingUp, LuSparkles, LuTwitch, LuLinkedin } from "react-icons/lu";
import { SiX } from 'react-icons/si';
import RevenueTracker from '@/components/escape-velocity/RevenueTracker';
import LiveStats from '@/components/escape-velocity/LiveStats';
import Link from 'next/link';
import {
  archiveMissionsData,
  portfolioNow,
} from '@/data/escape-velocity';

function MissionDescription({
  description,
  descriptionLinks,
}: {
  description: string;
  descriptionLinks?: { label: string; href: string }[];
}) {
  if (!descriptionLinks?.length) {
    return <p className="text-gray-400 text-sm sm:text-base leading-relaxed">{description}</p>;
  }
  const [firstLink] = descriptionLinks;
  const parts = description.split(firstLink.label);
  return (
    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
      {parts[0]}
      <a
        href={firstLink.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline text-blue-400 hover:text-blue-300"
      >
        {firstLink.label}
      </a>
      {parts[1]}
    </p>
  );
}

function ProductCard({
  product,
}: {
  product: (typeof archiveMissionsData)[0]['products'][0];
}) {
  const hasLink = product.link && product.link !== '#';
  const inner = (
    <div className="min-h-full bg-gray-800 border border-gray-600 rounded-lg p-3 flex flex-col items-center justify-center">
      <div className="flex flex-col items-center">
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="w-20 h-20 mb-2 rounded"
          />
        )}
        <p className="text-sm sm:text-base text-gray-300 text-center">{product.name}</p>
      </div>
      {product.ctaType === 'buy' && hasLink && (
        <p className="mt-2 px-3 py-1 text-xs rounded-sm bg-green-700 text-white font-semibold border border-green-500">
          Buy Now
        </p>
      )}
      {product.ctaType === 'preorder' && (
        <span className="mt-2 px-3 py-1 text-sm rounded-md bg-blue-700 text-white font-semibold border border-blue-500">
          Preorder
        </span>
      )}
      {product.ctaType === 'support' && (
        <span className="mt-2 px-3 py-1 text-sm rounded-md bg-yellow-700 text-white font-semibold border border-yellow-500">
          Support
        </span>
      )}
      {product.ctaType === 'development' && (
        <span className="mt-2 px-3 py-1 text-xs rounded-full bg-blue-900 text-blue-300 border border-blue-600 font-semibold">
          In Development
        </span>
      )}
    </div>
  );

  if (hasLink) {
    return (
      <Link href={product.link!} className="block">
        {inner}
      </Link>
    );
  }
  return inner;
}

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      <div className="fixed inset-0 z-0">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <Navigation />
        <section className="container mx-auto px-4 sm:px-6 py-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight">
              Reaching Escape Velocity
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-3 sm:mb-4">
              Building products in public
            </p>
          </motion.div>

          <div className="mx-auto max-w-4xl bg-gray-900 border border-gray-700 rounded-xl hover:border-purple-500 transition-colors">
            <RevenueTracker />
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 py-4">
          <div className="mx-auto w-64">
            <a
              href="https://robindeneef.substack.com"
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-6 py-2 sm:py-4 rounded-lg transition-colors text-lg w-full justify-center"
            >
              <LuMail className="w-6 h-6" />
              Follow Along
            </a>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 py-8 sm:py-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-6"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 flex items-center justify-center gap-3">
              <LuTrendingUp className="text-blue-400" />
              Live Stats
            </h2>
            <LiveStats />
          </motion.div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center">Now</h2>
            <div className="max-w-4xl mx-auto grid gap-4 sm:grid-cols-3">
              {portfolioNow.map((item) => (
                <div
                  key={item.name}
                  className="bg-gray-900 border border-gray-700 rounded-xl p-4 sm:p-5 hover:border-emerald-500 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-emerald-400 mb-2">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {item.name}
                      </a>
                    ) : (
                      item.name
                    )}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3">{item.description}</p>
                  <span className="text-xs uppercase tracking-wide text-gray-500">{item.status}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center flex items-center justify-center gap-3">
              <LuSparkles className="text-blue-400" />
              Archive
            </h2>

            <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
              {archiveMissionsData.map((mission, index) => (
                <div
                  key={mission.name}
                  className="bg-gray-900 border border-gray-700 rounded-xl p-4 sm:p-6 hover:border-blue-500 transition-colors group"
                >
                  <motion.details
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <summary className="text-lg sm:text-xl font-semibold text-blue-400 cursor-pointer flex items-center justify-between list-none">
                      <span className="flex items-center gap-3 flex-wrap">
                        <LuZap className="w-5 h-5 shrink-0" />
                        {mission.name}
                        {mission.period && (
                          <span className="text-sm font-normal text-gray-500">{mission.period}</span>
                        )}
                      </span>
                      <LuChevronDown className="w-5 h-5 transform transition-transform duration-300 group-open:rotate-180 shrink-0" />
                    </summary>
                    <div className="mt-4">
                      <MissionDescription
                        description={mission.description}
                        descriptionLinks={mission.descriptionLinks}
                      />
                    </div>
                  </motion.details>
                  <div className="mt-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {mission.products.map((product, productIndex) => (
                        <ProductCard key={productIndex} product={product} />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <footer className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 text-center border-t border-gray-800">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6"
          >
            <p className="text-sm sm:text-base text-gray-400 px-4">
              Following my journey? Let&apos;s connect and support each other!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <a
                href="https://robindeneef.substack.com"
                className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-colors text-sm sm:text-base"
              >
                <LuMail className="w-5 h-5" />
                Newsletter
              </a>
              <a
                href="https://twitter.com/robindeneef"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-colors text-sm sm:text-base"
              >
                <SiX className="w-5 h-5" />
                Follow on X
              </a>
              <a
                href="https://www.linkedin.com/in/robindeneef"
                className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-colors text-sm sm:text-base"
              >
                <LuLinkedin className="w-5 h-5" />
                LinkedIn
              </a>
              <a
                href="https://twitch.tv/HiNeph"
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-colors text-sm sm:text-base"
              >
                <LuTwitch className="w-5 h-5" />
                Check a Stream
              </a>
            </div>

            <p className="text-sm text-gray-500">
              Here&apos;s to reaching escape velocity! 🚀
            </p>
          </motion.div>
        </footer>
      </div>
    </div>
  );
}

export default App;