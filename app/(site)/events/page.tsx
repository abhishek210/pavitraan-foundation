import type { Metadata } from "next";
import { Container, Empty, EventRow, NewsCard, PageHeader } from "@/components/site";
import { getEvents, getNews } from "@/lib/data";

export const metadata: Metadata = { title: "Events & News | Pavitraan Foundation" };

export default async function EventsPage() {
  const [events, news] = await Promise.all([getEvents(), getNews()]);
  const now = Date.now() - 6 * 3600 * 1000;
  const upcoming = events.filter((e) => e.status === "upcoming" && new Date(e.starts_at).getTime() >= now).reverse();
  const past = events.filter((e) => !upcoming.includes(e));
  return (
    <>
      <PageHeader eyebrow="Events & news" title="What's happening" intro="Upcoming drives and camps, and updates from our work in and around Gorakhpur." />
      <Container className="grid gap-12 py-10 sm:py-16 lg:grid-cols-[1fr_1.4fr]">
        <section className="space-y-8">
          <div>
            <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-brand">Upcoming events</h2>
            {upcoming.length ? <ul className="space-y-3">{upcoming.map((e) => <EventRow key={e.id} e={e} />)}</ul> : <Empty>No upcoming events right now.</Empty>}
          </div>
          {past.length > 0 && (
            <div>
              <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-brand">Past events</h2>
              <ul className="space-y-3">{past.map((e) => <EventRow key={e.id} e={e} />)}</ul>
            </div>
          )}
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-brand">News & updates</h2>
          {news.length ? <ul className="space-y-4">{news.map((n) => <NewsCard key={n.id} n={n} />)}</ul> : <Empty>Updates will appear here soon.</Empty>}
        </section>
      </Container>
    </>
  );
}
