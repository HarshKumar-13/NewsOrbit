import Link from "next/link";
import { Search } from "lucide-react";
import { getArticles } from "@/lib/rss";

const tabs = [
  "top",
  "business",
  "technology",
  "science",
  "entertainment",
  "sports",
];

export default async function Home({
  searchParams,
}: {
  searchParams?: Promise<{
    category?: string;
    region?: string;
  }>;
}) {
  const params = await searchParams;

  const activeCategory = params?.category || "top";
  const activeRegion = params?.region || "india";

  const articles = await getArticles(
    activeCategory,
    activeRegion
  );

  const hero = articles[0];
  const topStories = articles.slice(1, 4);
  const newestStories = articles.slice(4, 8);
  const trendingStories = articles.slice(8, 12);
  const latestStories = articles.slice(12, 18);

  return (
    <main className="min-h-screen bg-zinc-100 text-zinc-950">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-black text-white">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-10 py-5">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-semibold tracking-tight">
              NewsOrbit
            </h1>
          </div>

          {/* India / World toggle */}
          <div className="flex items-center gap-3">
            <Link
              href={`/?region=india&category=${activeCategory}`}
              className={`rounded-full px-4 py-2 text-sm ${
                activeRegion === "india"
                  ? "bg-white text-black"
                  : "text-zinc-400"
              }`}
            >
              India
            </Link>

            <Link
              href={`/?region=world&category=${activeCategory}`}
              className={`rounded-full px-4 py-2 text-sm ${
                activeRegion === "world"
                  ? "bg-white text-black"
                  : "text-zinc-400"
              }`}
            >
              World
            </Link>

            <button className="rounded-full p-2 hover:bg-white/10">
              <Search size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-[1600px] flex-wrap gap-3 px-10 py-6">
          {tabs.map((tab) => (
            <Link
              key={tab}
              href={`/?region=${activeRegion}&category=${tab}`}
              className={`rounded-lg px-4 py-2 text-sm capitalize ${
                activeCategory === tab
                  ? "bg-black text-white"
                  : "text-zinc-600 hover:text-black"
              }`}
            >
              {tab}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-10 py-10">
        {/* HERO SECTION */}
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <img
              src={hero?.image}
              alt={hero?.title}
              className="mb-6 h-[520px] w-full object-cover"
            />

            <p className="mb-3 text-sm text-zinc-500">
              {hero?.publishedAt || "Apr 07, 2026 • 17:52"} • 5 min read
            </p>

            <h2 className="mb-5 text-6xl font-light leading-tight">
              {hero?.title}
            </h2>

            <p className="text-lg leading-8 text-zinc-600">
              {hero?.description}
            </p>
          </div>

          {/* SIDE STORIES */}
          <div className="space-y-10">
            {topStories.map((story, index) => (
              <div
                key={index}
                className="border-b border-zinc-300 pb-8"
              >
                <img
                  src={story.image}
                  alt={story.title}
                  className="mb-4 h-56 w-full object-cover"
                />

                <h3 className="mb-3 text-3xl font-light leading-snug">
                  {story.title}
                </h3>

                <p className="text-base leading-7 text-zinc-600">
                  {story.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* NEWEST STORIES */}
        <section className="mt-20">
          <h2 className="mb-8 text-4xl font-light">
            Newest Stories
          </h2>

          <div className="grid gap-8 md:grid-cols-4">
            {newestStories.map((story, index) => (
              <div key={index}>
                <img
                  src={story.image}
                  alt={story.title}
                  className="mb-4 h-56 w-full object-cover"
                />

                <h3 className="mb-2 text-2xl font-light">
                  {story.title}
                </h3>

                <p className="text-zinc-600">
                  {story.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* TRENDING */}
        <section className="mt-20">
          <h2 className="mb-8 text-4xl font-light">
            Trending News
          </h2>

          <div className="grid gap-10 md:grid-cols-2">
            {trendingStories.map((story, index) => (
              <div key={index}>
                <img
                  src={story.image}
                  alt={story.title}
                  className="mb-4 h-72 w-full object-cover"
                />

                <h3 className="mb-3 text-3xl font-light">
                  {story.title}
                </h3>

                <p className="text-zinc-600">
                  {story.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* LATEST WORLD / INDIA */}
        <section className="mt-20">
          <h2 className="mb-8 text-4xl font-light">
            Latest {activeRegion === "india" ? "India" : "World"} News
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {latestStories.map((story, index) => (
              <div key={index}>
                <img
                  src={story.image}
                  alt={story.title}
                  className="mb-4 h-48 w-full object-cover"
                />

                <h3 className="mb-2 text-2xl font-light">
                  {story.title}
                </h3>

                <p className="text-zinc-600">
                  {story.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-20 border-t border-zinc-300 pt-8 text-sm text-zinc-500">
          © 2026 NEWSORBIT — Editorial Headlines
        </footer>
      </section>
    </main>
  );
}
