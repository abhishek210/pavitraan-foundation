import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { ChangePasswordForm } from "@/components/AdminForms";
import { Card, PageTitle } from "@/components/Workspace";
import { Stat } from "@/components/admin-ui";
import { requireRole } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import { db } from "@/lib/supabase/admin";
import { inr } from "@/lib/format";

export default async function Overview() {
  const me = await requireRole(["admin", "coordinator"]);
  const isAdmin = me.role === "admin";
  const [st, don, members, apps, msgs, events, docs, myMember, leaderPhotos] = await Promise.all([
    getSettings(),
    db().from("donations").select("amount, status"),
    db().from("members").select("id", { count: "exact", head: true }).eq("status", "active"),
    db().from("applications").select("id", { count: "exact", head: true }).eq("status", "pending"),
    db().from("messages").select("id", { count: "exact", head: true }).eq("is_read", false),
    db().from("events").select("id", { count: "exact", head: true }).eq("status", "upcoming").gte("starts_at", new Date().toISOString()),
    db().from("documents").select("id", { count: "exact", head: true }),
    db().from("members").select("code").eq("user_id", me.id).maybeSingle(),
    db().from("members").select("id", { count: "exact", head: true }).eq("team", "leadership").not("photo_url", "is", null),
  ]);
  const paid = (don.data ?? []).filter((d) => d.status === "paid");
  const refunded = (don.data ?? []).length - paid.length;
  const total = paid.reduce((s, d) => s + Number(d.amount), 0);

  const checklist = [
    { done: !!st.upi_id && !!st.upi_qr_url, label: "UPI ID and QR code", href: "/admin/settings" },
    { done: !!st.pan && !!st.urn_80g, label: "PAN and 80G registration on receipts", href: "/admin/settings" },
    { done: !!st.reg_12a, label: "12A number", href: "/admin/settings" },
    { done: !!st.darpan, label: "NGO DARPAN ID", href: "/admin/settings" },
    { done: (members.count ?? 0) >= 3, label: "Founders added as members", href: "/admin/members" },
    { done: (leaderPhotos.count ?? 0) >= 3, label: "Founder photos uploaded", href: "/admin/members" },
    { done: (docs.count ?? 0) > 0, label: "Registration certificate published in Documents", href: "/admin/documents" },
    { done: !!(st.facebook || st.instagram || st.youtube || st.x), label: "Social media links", href: "/admin/settings" },
  ];

  return (
    <>
      <PageTitle>Overview</PageTitle>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {isAdmin && <Stat value={inr(total)} label="Received" />}
        {isAdmin && <Stat value={paid.length} label="Paid receipts" />}
        {isAdmin && <Stat value={refunded} label="Refunded" />}
        <Stat value={members.count ?? 0} label="Active members" />
        <Stat value={apps.count ?? 0} label="Applications waiting" tone={apps.count ? "gold" : undefined} />
        <Stat value={msgs.count ?? 0} label="Unread messages" tone={msgs.count ? "gold" : undefined} />
        <Stat value={events.count ?? 0} label="Upcoming events" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {isAdmin ? (
          <Card title="Setup checklist">
            <ul className="space-y-2.5">
              {checklist.map((c) => (
                <li key={c.label}>
                  <Link href={c.href} className="flex items-center gap-2.5 hover:underline">
                    {c.done ? <CheckCircle2 className="h-5 w-5 text-brand" aria-label="Done" /> : <Circle className="h-5 w-5 text-muted" aria-label="To do" />}
                    <span className={c.done ? "text-muted line-through" : "font-medium"}>{c.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ) : (
          <Card title="Your role">
            <p className="text-muted">
              Coordinators can add events, news and gallery photos, read messages, and view donations, members and applications.
              Approving members, recording donations and changing settings is done by an admin.
            </p>
            {myMember.data && (
              <p className="mt-3 text-sm">
                Your member record: <strong>{myMember.data.code}</strong> ·{" "}
                <a href={`/api/pdf/member/${myMember.data.code}/id-card`} target="_blank" className="font-semibold text-brand underline">Open ID card</a>
              </p>
            )}
          </Card>
        )}
        <ChangePasswordForm />
      </div>
    </>
  );
}
