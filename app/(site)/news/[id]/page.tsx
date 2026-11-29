import { notFound } from "next/navigation";
import Link from "next/link";
import Img from "@/components/Img";
import { Container, PageHeader } from "@/components/site";
import { getNewsItem } from "@/lib/data";
import { fmtDate, paragraphs } from "@/lib/format";

export default async function NewsPage({ params }: { params: Promise<{ id: string }> }) {
  const n = await getNewsItem((await params).id);
  if (!n) notFound();
  return (
    <>
      <PageHeader eyebrow={`${n.category} · ${fmtDate(n.published_at)}`} title={n.title} intro={n.excerpt ?? undefined} />
      <Container className="max-w-3xl py-12">
        {n.image_url && <Img src={n.image_url} alt="" className="mb-8 w-full rounded-3xl" />}
        <div className="space-y-4 text-lg leading-relaxed text-ink/85">{paragraphs(n.body).map((p, i) => <p key={i}>{p}</p>)}</div>
        <Link href="/events" className="mt-10 inline-block font-semibold text-brand underline">← All updates</Link>
      </Container>
    </>
  );
}
