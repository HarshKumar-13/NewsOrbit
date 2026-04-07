"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Article } from "@/types/articles";

interface NewsStripProps {
  articles: Article[];
}

export default function NewsStrip({ articles }: NewsStripProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeArticle = articles[activeIndex];

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (scrollRef.current) {
      e.preventDefault();
      scrollRef.current.scrollLeft += e.deltaY;
    }
  };

  return (
    <section className="relative px-10 mt-16 min-h-[620px] overflow-hidden">
      {/* Cinematic background */}
      <AnimatePresence mode="wait">
        {activeArticle?.image && (
          <motion.div
            key={activeArticle.image}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-0 z-0"
          >
            <div
              className="absolute inset-0 bg-cover bg-center grayscale"
              style={{
                backgroundImage: `url(${activeArticle.image})`,
              }}
            />
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Featured hero card */}
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mb-10"
      >
        <Card className="bg-white/5 border-white/10 backdrop-blur-xl rounded-3xl shadow-2xl">
          <CardContent className="p-8 md:p-10">
            <p className="text-xs tracking-[0.25em] text-neutral-400 uppercase mb-3">
              Curated Story
            </p>

            <h2 className="text-3xl md:text-5xl font-light leading-tight max-w-4xl mb-6">
              {activeArticle?.title}
            </h2>

            <div className="flex items-center gap-6 text-sm text-neutral-400 mb-6">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} />
                <span>
                  {activeArticle?.date
                    ? new Date(activeArticle.date).toDateString()
                    : "Latest"}
                </span>
              </div>
            </div>

            <a
              href={activeArticle?.link || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 px-5 py-3 hover:bg-white/10 transition-all duration-300"
            >
              Read Full Story
              <ArrowUpRight size={16} />
            </a>
          </CardContent>
        </Card>
      </motion.div>

      {/* Horizontal article cards */}
      <div
        ref={scrollRef}
        onWheel={handleWheel}
        className="relative z-10 flex gap-6 overflow-x-auto pb-6"
      >
        {articles.map((article: Article, index: number) => {
          const isActive = activeIndex === index;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: index * 0.08,
                duration: 0.4,
              }}
              onMouseEnter={() => setActiveIndex(index)}
              className="min-w-[340px] cursor-pointer"
            >
              <Card
                className={`rounded-3xl transition-all duration-300 backdrop-blur-xl ${
                  isActive
                    ? "bg-white/10 border-white/20 scale-[1.02] shadow-2xl"
                    : "bg-white/[0.03] border-white/5 hover:bg-white/[0.06]"
                }`}
              >
                <CardContent className="p-6">
                  <p className="text-xs tracking-[0.2em] text-neutral-400 uppercase mb-4">
                    Featured
                  </p>

                  <h3 className="text-2xl font-light leading-snug">
                    {article.title}
                  </h3>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}