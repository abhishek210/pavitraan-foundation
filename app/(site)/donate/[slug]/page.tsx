import { notFound } from "next/navigation";
import Link from "next/link";
import DonatePanel from "@/components/DonatePanel";
import Img from "@/components/Img";
import { Container, PageHeader, Progress } from "@/components/site";
import { getCampaign, getSettings } from "@/lib/data";
import { paragraphs } from "@/lib/format";

export default async function CampaignPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [st, c] = await Promise.all([getSettings(), getCampaign(slug)]);
  if (!c) notFound();
  return (
    <>
      <PageHeader eyebrow={c.location ?? "Campaign"} title={c.title} intro={c.summary ?? undefined} />
      <Container className="grid items-start gap-10 py-12 lg:grid-cols-[1.3fr_1fr]">
        <article>
          {c.image_url && <Img src={c.image_url} alt="" className="mb-6 w-full rounded-3xl" />}
          <div className="mb-6 rounded-2xl bg-white p-5 ring-1 ring-brand/10">
            <Progress raised={c.raised ?? 0} goal={c.goal ? Number(c.goal) : null} />
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-ink/85">{paragraphs(c.story).map((p, i) => <p key={i}>{p}</p>)}</div>
          {!c.is_active && <p className="mt-6 rounded-xl bg-accent-light p-4 font-semibold text-brand-dark">This campaign has closed. Donations now go to our general fund.</p>}
          <Link href="/donate" className="mt-8 inline-block font-semibold text-brand underline">← All campaigns</Link>
        </article>
        <div>
          <p className="mb-3 text-center text-sm text-muted">Mention “{c.title}” in your WhatsApp message so we add your gift to this campaign.</p>
          <DonatePanel st={st} campaign={c.title} />
        </div>
      </Container>
    </>
  );
}
