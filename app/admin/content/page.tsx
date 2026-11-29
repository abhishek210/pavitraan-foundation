import { PartnerForm, StoryForm } from "@/components/AdminForms";
import { ActionButton } from "@/components/forms";
import { Card, PageTitle } from "@/components/Workspace";
import { EditLink, Pill } from "@/components/admin-ui";
import { deletePartner, deleteStory } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import type { Partner, Story } from "@/lib/types";

export default async function ContentAdmin({ searchParams }: { searchParams: Promise<{ story?: string; partner?: string }> }) {
  await requireRole(["admin"]);
  const sp = await searchParams;
  const [{ data: s }, { data: p }] = await Promise.all([
    db().from("stories").select("*").order("created_at", { ascending: false }),
    db().from("partners").select("*").order("sort_order").order("name"),
  ]);
  const stories = (s as Story[]) ?? [];
  const partners = (p as Partner[]) ?? [];
  const story = sp.story ? stories.find((x) => x.id === sp.story) ?? null : null;
  const partner = sp.partner ? partners.find((x) => x.id === sp.partner) ?? null : null;
  return (
    <>
      <PageTitle>Stories & partners</PageTitle>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <StoryForm key={story?.id ?? "new"} s={story} />
          <Card title="Stories">
            {stories.length === 0 && <p className="text-muted">None yet.</p>}
            <ul className="divide-y divide-brand/10">
              {stories.map((x) => (
                <li key={x.id} className="py-3">
                  <p className="text-sm">“{x.quote}”</p>
                  <p className="mt-1 text-xs text-muted">{x.person}{x.context && ` · ${x.context}`} {!x.is_published && <Pill tone="grey">hidden</Pill>}</p>
                  <div className="mt-2 flex gap-2"><EditLink href={`/admin/content?story=${x.id}`} /><ActionButton action={deleteStory} fields={{ id: x.id }} confirm="Delete?">Delete</ActionButton></div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <div className="space-y-4">
          <PartnerForm key={partner?.id ?? "new"} p={partner} />
          <Card title="Partners">
            {partners.length === 0 && <p className="text-muted">None yet.</p>}
            <ul className="divide-y divide-brand/10">
              {partners.map((x) => (
                <li key={x.id} className="flex items-center justify-between gap-2 py-3">
                  <span className="font-medium">{x.name}</span>
                  <span className="flex gap-2"><EditLink href={`/admin/content?partner=${x.id}`} /><ActionButton action={deletePartner} fields={{ id: x.id }} confirm="Delete?">Delete</ActionButton></span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
