import { currentProfile, isStaff } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import type { Donation } from "@/lib/types";

const cell = (v: unknown) => {
  let s = v === null || v === undefined ? "" : String(v);
  // Prevent spreadsheet formula injection
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET(req: Request) {
  const me = await currentProfile();
  if (!isStaff(me)) return new Response("Not allowed", { status: 403 });
  const q = (new URL(req.url).searchParams.get("q") ?? "").replace(/[%,()]/g, "").trim();
  let query = db().from("donations").select("*, campaigns(title)").order("donated_on", { ascending: false });
  if (q) query = query.or(`donor_name.ilike.%${q}%,receipt_no.ilike.%${q}%,email.ilike.%${q}%,phone.ilike.%${q}%,reference.ilike.%${q}%`);
  const { data } = await query;
  const cols = ["Receipt", "Date", "Donor", "Email", "Phone", "PAN", "Address", "City", "Amount", "Mode", "Reference", "Campaign", "Status", "80G", "Note"];
  const rows = ((data as Donation[]) ?? []).map((d) =>
    [d.receipt_no, d.donated_on, d.donor_name, d.email, d.phone, d.pan, d.address, d.city, d.amount, d.mode, d.reference, d.campaigns?.title ?? "General fund", d.status, d.is_80g ? "Yes" : "No", d.note]
      .map(cell)
      .join(","),
  );
  const csv = "﻿" + [cols.map(cell).join(","), ...rows].join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="donations-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
