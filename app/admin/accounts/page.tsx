import { AccountRow, NewAccountForm } from "@/components/AdminForms";
import { PageTitle } from "@/components/Workspace";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import type { Profile } from "@/lib/types";

export default async function AccountsAdmin() {
  const me = await requireRole(["admin"]);
  const { data } = await db().from("profiles").select("*").order("role").order("name");
  const list = (data as Profile[]) ?? [];
  return (
    <>
      <PageTitle>Accounts</PageTitle>
      <p className="mb-6 text-muted">
        <strong>Admin</strong>: everything. <strong>Coordinator</strong>: events, news, gallery, messages; can view donations, members and applications.{" "}
        <strong>Member</strong>: their own record, ID card, certificate, letter and donations.
      </p>
      <NewAccountForm />
      <h2 className="mb-3 mt-10 text-lg font-bold text-brand">All accounts ({list.length})</h2>
      <ul className="space-y-3">
        {list.map((p) => <li key={p.id}><AccountRow p={p} isMe={p.id === me.id} /></li>)}
      </ul>
    </>
  );
}
