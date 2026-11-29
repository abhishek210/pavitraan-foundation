import { currentProfile, isStaff } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import { appointmentPdf, certificatePdf, idCardPdf } from "@/lib/pdf/documents";
import { db } from "@/lib/supabase/admin";
import type { Member } from "@/lib/types";

const makers = { "id-card": idCardPdf, certificate: certificatePdf, appointment: appointmentPdf } as const;

export async function GET(_req: Request, { params }: { params: Promise<{ code: string; doc: string }> }) {
  const { code, doc } = await params;
  const me = await currentProfile();
  if (!me) return new Response("Please sign in", { status: 401 });
  if (!(doc in makers)) return new Response("Not found", { status: 404 });

  const { data } = await db().from("members").select("*").eq("code", code).maybeSingle();
  const m = data as Member | null;
  if (!m) return new Response("Not found", { status: 404 });
  if (!isStaff(me) && m.user_id !== me.id) return new Response("Not allowed", { status: 403 });

  const pdf = await makers[doc as keyof typeof makers](await getSettings(), m);
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${m.code}-${doc}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
