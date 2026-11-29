import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getCampaigns, getEvents, getNews } from "@/lib/data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...["/about", "/team", "/donate", "/apply", "/events", "/gallery", "/documents", "/contact"].map((p) => ({
      url: `${site.url}${p}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "/donate" || p === "/about" ? 0.9 : 0.7,
    })),
  ];
  const [campaigns, events, news] = await Promise.all([getCampaigns(), getEvents(), getNews()]).catch(() => [[], [], []] as const);
  return [
    ...pages,
    ...campaigns.map((c) => ({ url: `${site.url}/donate/${c.slug}`, lastModified: new Date(c.created_at), priority: 0.6 })),
    ...events.map((e) => ({ url: `${site.url}/events/${e.id}`, lastModified: new Date(e.starts_at), priority: 0.5 })),
    ...news.map((n) => ({ url: `${site.url}/news/${n.id}`, lastModified: new Date(n.published_at), priority: 0.5 })),
  ];
}
