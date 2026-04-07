export type Article = {
  title: string;
  description: string;
  image: string;
  link: string;
  publishedAt: string;
};

const fallbackImage =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1600&auto=format&fit=crop";

function limitWords(text: string, limit: number = 20) {
  const words = text.split(" ");

  if (words.length <= limit) return text;

  return words.slice(0, limit).join(" ") + "...";
}

function formatDate(dateString?: string) {
  if (!dateString) return "Today • 8:00 AM";

  const date = new Date(dateString);

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export async function getArticles(
  category: string = "top",
  region: string = "india"
): Promise<Article[]> {
  const apiKey = process.env.NEWSDATA_API_KEY;

  const query =
    region === "india"
      ? `${category} india`
      : category === "top"
      ? "world news"
      : category;

  const url = `https://newsdata.io/api/1/news?apikey=${apiKey}&language=en&q=${encodeURIComponent(
    query
  )}`;

  const res = await fetch(url, {
    next: { revalidate: 1800 },
  });

  const data = await res.json();

  const rawArticles = data.results || [];

  const seenTitles = new Set<string>();

  const articles: Article[] = rawArticles
    .filter((item: any) => {
      if (!item.title) return false;
      if (seenTitles.has(item.title)) return false;

      seenTitles.add(item.title);
      return true;
    })
    .slice(0, 18)
    .map((item: any) => ({
      title: item.title,
      description: limitWords(
        item.description ||
          "Stay updated with the latest developments and breaking headlines from around the world.",
        20
      ),
      image: item.image_url || fallbackImage,
      link: item.link,
      publishedAt: formatDate(item.pubDate),
    }));

  return articles;
}