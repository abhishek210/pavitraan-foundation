import { ApproveForm } from "@/components/AdminForms";
import { ActionButton } from "@/components/forms";
import { Card, PageTitle } from "@/components/Workspace";
import { Pill, Table, Td } from "@/components/admin-ui";
import { declineApplication } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { fmtDate } from "@/lib/format";
import type { Application } from "@/lib/types";

export default async function ApplicationsPage({ searchParams }: { searchParams: Promise<{ done?: string }> }) {
  const me = await requireRole(["admin", "coordinator"]);
  const isAdmin = me.role === "admin";
  const { done } = await searchParams;
  const { data } = await db().from("applications").select("*").order("created_at", { ascending: false }).limit(300);
  const list = (data as Application[]) ?? [];
  const pending = list.filter((a) => a.status === "pending");
  const reviewed = list.filter((a) => a.status !== "pending");

  return (
    <>
      <PageTitle>Applications</PageTitle>
      {done && (
        <p role="status" className="mb-4 rounded-xl bg-brand-light px-4 py-3 font-semibold text-brand">
          {done.slice(0, 300)}
        </p>
      )}
      {!isAdmin && <p className="mb-4 rounded-xl bg-accent-light px-4 py-3 text-sm text-brand-dark">You can read applications. Only an admin can approve them and issue a login.</p>}
      <div className="space-y-4">
        {pending.length === 0 && <Card><p className="text-muted">No applications waiting.</p></Card>}
        {pending.map((a) => (
          <Card key={a.id}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-brand">{a.name} <Pill tone="gold">PENDING</Pill></h2>
                <p className="text-sm text-muted">
                  {a.kind === "member" ? "Membership" : "Volunteer"} · {a.phone}{a.email && ` · ${a.email}`}{a.city && ` · ${a.city}`} · {fmtDate(a.created_at)}
                </p>
              </div>
              {isAdmin && <ActionButton action={declineApplication} fields={{ id: a.id }} confirm="Decline?">Decline</ActionButton>}
            </div>
            {a.message && <p className="mt-3 whitespace-pre-line rounded-xl bg-cream p-3 text-ink/85">{a.message}</p>}
            {isAdmin && <ApproveForm id={a.id} kind={a.kind} hasEmail={!!a.email} />}
          </Card>
        ))}
      </div>

      {reviewed.length > 0 && (
        <>
          <h2 className="mb-3 mt-10 text-lg font-bold text-brand">Reviewed</h2>
          <Table head={["Name", "Type", "Contact", "Date", "Status"]}>
            {reviewed.map((a) => (
              <tr key={a.id}>
                <Td className="font-medium">{a.name}</Td>
                <Td>{a.kind}</Td>
                <Td className="text-xs">{a.phone}{a.email && <span className="block">{a.email}</span>}</Td>
                <Td>{fmtDate(a.created_at)}</Td>
                <Td><Pill tone={a.status === "approved" ? "green" : "grey"}>{a.status}</Pill></Td>
              </tr>
            ))}
          </Table>
        </>
      )}
    </>
  );
}
