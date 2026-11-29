import Link from "next/link";
import { CampaignForm } from "@/components/AdminForms";
import { ActionButton } from "@/components/forms";
import { PageTitle } from "@/components/Workspace";
import { EditLink, Pill, Table, Td } from "@/components/admin-ui";
import { deleteCampaign } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { getCampaigns } from "@/lib/data";
import { inr } from "@/lib/format";

export default async function CampaignsAdmin({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  await requireRole(["admin"]);
  const { edit } = await searchParams;
  const list = await getCampaigns(false);
  const editing = edit ? list.find((c) => c.id === edit) ?? null : null;
  return (
    <>
      <PageTitle>Campaigns</PageTitle>
      <Table head={["Campaign", "Raised", "Status", ""]} empty={list.length === 0}>
        {list.map((c) => (
          <tr key={c.id}>
            <Td><Link href={`/donate/${c.slug}`} target="_blank" className="font-semibold hover:underline">{c.title}</Link><span className="block text-xs text-muted">{c.location}</span></Td>
            <Td>{inr(c.raised ?? 0)}{c.goal ? <span className="text-muted"> / {inr(c.goal)}</span> : null}</Td>
            <Td><Pill tone={c.is_active ? "green" : "grey"}>{c.is_active ? "open" : "closed"}</Pill></Td>
            <Td><div className="flex gap-2"><EditLink href={`/admin/campaigns?edit=${c.id}#form`} /><ActionButton action={deleteCampaign} fields={{ id: c.id }} confirm="Delete? Donations stay, moved to general fund.">Delete</ActionButton></div></Td>
          </tr>
        ))}
      </Table>
      <div className="mt-8" id="form"><CampaignForm key={editing?.id ?? "new"} c={editing} /></div>
    </>
  );
}
