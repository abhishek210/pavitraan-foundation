import { Card, PageTitle } from "@/components/Workspace";
import { PdfLink } from "@/components/admin-ui";
import { Avatar } from "@/components/site";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { fmtDate } from "@/lib/format";
import type { Member } from "@/lib/types";

async function myMember(userId: string) {
  const { data } = await db().from("members").select("*").eq("user_id", userId).maybeSingle();
  return data as Member | null;
}

export default async function MyRecord() {
  const me = await requireRole(["member"]);
  const m = await myMember(me.id);
  if (!m) {
    return (
      <>
        <PageTitle>My record</PageTitle>
        <Card><p className="text-muted">Your login is not linked to a member record yet. Please contact the office.</p></Card>
      </>
    );
  }
  const label = m.team === "leadership" ? "Leadership" : m.team === "member" ? "Member" : "Volunteer";
  return (
    <>
      <PageTitle>My record</PageTitle>
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-brand/10 sm:flex">
        <div className="flex flex-col items-center justify-between gap-4 bg-brand p-6 text-center sm:w-48">
          <div>
            <p className="text-xs font-bold tracking-widest text-accent">PAVITRAAN</p>
            <p className="text-xl font-bold text-white">{label}</p>
          </div>
          <Avatar name={m.name} photo={m.photo_url} />
          <p className="font-mono text-sm text-white">{m.code}</p>
        </div>
        <div className="flex-1 p-6">
          <h2 className="text-2xl font-bold text-brand">{m.name}</h2>
          <p className="font-semibold text-[#9a6412]">{m.designation}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            {[
              ["City", [m.city, m.state].filter(Boolean).join(", ")],
              ["Blood group", m.blood_group],
              ["Phone", m.phone],
              ["Member since", fmtDate(m.joined_on)],
              ["Valid through", m.valid_until ? fmtDate(m.valid_until) : "—"],
              ["Status", m.status],
            ].map(([k, v]) => (
              <div key={k}><dt className="text-muted">{k}</dt><dd className="font-semibold">{v || "—"}</dd></div>
            ))}
          </dl>
        </div>
      </div>
      <Card title="ID card and letters" className="mt-6">
        <div className="flex flex-wrap gap-3">
          <PdfLink href={`/api/pdf/member/${m.code}/id-card`}>Open ID card (PDF)</PdfLink>
          <PdfLink href={`/api/pdf/member/${m.code}/certificate`}>Membership certificate</PdfLink>
          <PdfLink href={`/api/pdf/member/${m.code}/appointment`}>Appointment letter</PdfLink>
        </div>
        <p className="mt-3 text-sm text-muted">Anyone can scan the QR code on your card to confirm you are a member.</p>
      </Card>
    </>
  );
}
