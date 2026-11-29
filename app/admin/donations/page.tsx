import { DonationForm } from "@/components/AdminForms";
import { ActionButton } from "@/components/forms";
import { PageTitle } from "@/components/Workspace";
import { EditLink, PdfLink, Pill, ReadOnlyNote, Table, Td } from "@/components/admin-ui";
import { setDonationStatus } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { getCampaigns } from "@/lib/data";
import { db } from "@/lib/supabase/admin";
import { fmtDate, inr } from "@/lib/format";
import type { Donation } from "@/lib/types";

export default async function DonationsPage({ searchParams }: { searchParams: Promise<{ q?: string; edit?: string }> }) {
  const me = await requireRole(["admin", "coordinator"]);
  const isAdmin = me.role === "admin";
  const { q = "", edit } = await searchParams;

  let query = db().from("donations").select("*, campaigns(title)").order("created_at", { ascending: false }).limit(300);
  const term = q.trim().replace(/[%,()]/g, "");
  if (term) {
    query = query.or(`donor_name.ilike.%${term}%,receipt_no.ilike.%${term}%,email.ilike.%${term}%,phone.ilike.%${term}%,reference.ilike.%${term}%`);
  }
  const [{ data }, campaigns] = await Promise.all([query, getCampaigns(false)]);
  const list = (data as Donation[]) ?? [];
  let editing: Donation | null = null;
  if (isAdmin && edit && /^[0-9a-f-]{36}$/i.test(edit)) {
    const { data: one } = await db().from("donations").select("*").eq("id", edit).maybeSingle();
    editing = one as Donation | null;
  }

  return (
    <>
      <PageTitle
        action={
          <a href={`/admin/donations/export${term ? `?q=${encodeURIComponent(term)}` : ""}`} className="rounded-full border border-brand/20 px-4 py-2 text-sm font-semibold text-brand hover:bg-brand-light">
            Export CSV
          </a>
        }
      >
        Donations
      </PageTitle>
      {!isAdmin && <ReadOnlyNote />}

      <form className="mb-4 flex gap-2">
        <input name="q" defaultValue={q} placeholder="Search name, receipt, email, phone, UPI ref…" aria-label="Search donations" className="w-full max-w-md rounded-full border border-brand/20 bg-white px-4 py-2.5 text-base sm:py-2 sm:text-sm" />
        <button className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white">Search</button>
      </form>

      <Table head={["Receipt", "Donor", "Amount", "Status", "Mode", ""]} empty={list.length === 0}>
        {list.map((d) => (
          <tr key={d.id}>
            <Td>
              <span className="font-semibold">{d.receipt_no}</span>
              <span className="block text-xs text-muted">{fmtDate(d.donated_on)}</span>
            </Td>
            <Td>
              <span className="font-medium">{d.donor_name}</span>
              <span className="block text-xs text-muted">{[d.email, d.phone].filter(Boolean).join(" · ")}</span>
              <span className="block text-xs text-muted">{d.campaigns?.title ?? "General fund"}</span>
            </Td>
            <Td className="font-semibold">{inr(d.amount, { decimals: true })}</Td>
            <Td><Pill tone={d.status === "paid" ? "green" : "red"}>{d.status.toUpperCase()}</Pill></Td>
            <Td>{d.mode}{d.reference && <span className="block max-w-[10rem] truncate text-xs text-muted">{d.reference}</span>}</Td>
            <Td>
              <div className="flex flex-wrap items-start gap-2">
                <PdfLink href={`/api/pdf/receipt/${d.id}`}>PDF</PdfLink>
                {isAdmin && <EditLink href={`/admin/donations?edit=${d.id}`} />}
                {isAdmin && (
                  <ActionButton
                    action={setDonationStatus}
                    fields={{ id: d.id, status: d.status === "paid" ? "refunded" : "paid" }}
                    confirm={d.status === "paid" ? "Mark refunded?" : "Mark paid again?"}
                  >
                    {d.status === "paid" ? "Mark refunded" : "Mark paid"}
                  </ActionButton>
                )}
              </div>
            </Td>
          </tr>
        ))}
      </Table>

      {isAdmin && (
        <div className="mt-8" id="form">
          <DonationForm key={editing?.id ?? "new"} d={editing} campaigns={campaigns} />
        </div>
      )}
    </>
  );
}
