import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, XCircle } from "lucide-react";
import { Avatar, Container } from "@/components/site";
import { supabaseConfigured } from "@/lib/env";
import { db } from "@/lib/supabase/admin";
import { fmtDate } from "@/lib/format";
import type { Member } from "@/lib/types";

export const metadata: Metadata = { title: "Member verification | Pavitraan Foundation", robots: { index: false } };

export default async function VerifyPage({ params }: { params: Promise<{ code: string }> }) {
  const code = decodeURIComponent((await params).code).toUpperCase();
  let m: Pick<Member, "name" | "designation" | "status" | "valid_until" | "photo_url" | "city" | "code"> | null = null;
  if (supabaseConfigured && /^PF-M-\d+$/.test(code)) {
    const { data } = await db().from("members").select("name, designation, status, valid_until, photo_url, city, code").eq("code", code).maybeSingle();
    m = data;
  }
  const expired = m?.valid_until ? new Date(m.valid_until) < new Date(new Date().toDateString()) : false;
  const valid = m && m.status === "active" && !expired;

  return (
    <Container className="max-w-lg py-16">
      {!m ? (
        <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-red-200">
          <XCircle className="mx-auto h-14 w-14 text-red-700" aria-hidden />
          <h1 className="mt-4 text-2xl font-bold text-red-800">Not found</h1>
          <p className="mt-2 text-muted">No member with code <strong>{code}</strong> is on our records.</p>
        </div>
      ) : (
        <div className={`rounded-3xl bg-white p-8 text-center ring-2 ${valid ? "ring-brand" : "ring-red-300"}`}>
          <div className="flex justify-center"><Avatar name={m.name} photo={m.photo_url} /></div>
          <p className={`mt-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${valid ? "bg-brand-light text-brand" : "bg-red-50 text-red-800"}`}>
            {valid ? <BadgeCheck className="h-4 w-4" aria-hidden /> : <XCircle className="h-4 w-4" aria-hidden />}
            {valid ? "Verified member" : expired ? "Card expired" : "Not active"}
          </p>
          <h1 className="mt-3 text-2xl font-bold text-brand">{m.name}</h1>
          <p className="font-semibold text-[#9a6412]">{m.designation}</p>
          <dl className="mt-5 grid grid-cols-2 gap-3 text-left text-sm">
            <div><dt className="text-muted">Member code</dt><dd className="font-semibold">{m.code}</dd></div>
            <div><dt className="text-muted">Valid through</dt><dd className="font-semibold">{m.valid_until ? fmtDate(m.valid_until) : "—"}</dd></div>
          </dl>
        </div>
      )}
      <Link href="/verify" className="mt-6 block text-center font-semibold text-brand underline">Verify another code</Link>
    </Container>
  );
}
