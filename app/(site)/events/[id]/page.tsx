import { notFound } from "next/navigation";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import Img from "@/components/Img";
import { Container, PageHeader } from "@/components/site";
import { getEvent } from "@/lib/data";
import { fmtDateTime, paragraphs } from "@/lib/format";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const e = await getEvent((await params).id);
  if (!e) notFound();
  return (
    <>
      <PageHeader eyebrow={e.status === "upcoming" ? "Upcoming event" : `Event · ${e.status}`} title={e.title} intro={e.summary ?? undefined} />
      <Container className="max-w-3xl py-12">
        <div className="mb-6 flex flex-wrap gap-4 font-semibold text-brand">
          <span className="flex items-center gap-1.5"><CalendarDays className="h-5 w-5" aria-hidden />{fmtDateTime(e.starts_at)}</span>
          {e.location && <span className="flex items-center gap-1.5"><MapPin className="h-5 w-5" aria-hidden />{e.location}</span>}
        </div>
        {e.image_url && <Img src={e.image_url} alt="" className="mb-8 w-full rounded-3xl" />}
        <div className="space-y-4 text-lg leading-relaxed text-ink/85">{paragraphs(e.details).map((p, i) => <p key={i}>{p}</p>)}</div>
        <Link href="/events" className="mt-10 inline-block font-semibold text-brand underline">← All events</Link>
      </Container>
    </>
  );
}
