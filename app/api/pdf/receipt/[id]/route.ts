import { currentProfile, isStaff } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import { receiptPdf } from "@/lib/pdf/documents";
import { db } from "@/lib/supabase/admin";
import type { Donation } from "@/lib/types";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const me = await currentProfile();
  if (!me) return new Response("Please sign in", { status: 401 });
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response("Not found", { status: 404 });

  const { data } = await db().from("donations").select("*, campaigns(title)").eq("id", id).maybeSingle();
  const d = data as Donation | null;
  if (!d) return new Response("Not found", { status: 404 });
  // Members may only download receipts for gifts made with their own email
  if (!isStaff(me) && (d.email ?? "").toLowerCase() !== me.email.toLowerCase()) {
    return new Response("Not allowed", { status: 403 });
  }

  const pdf = await receiptPdf(await getSettings(), d);
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${d.receipt_no}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
