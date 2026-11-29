import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container, PageHeader } from "@/components/site";
import { inputCls } from "@/components/forms";

export const metadata: Metadata = { title: "Verify a member | Pavitraan Foundation" };

export default async function VerifyIndex({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams;
  if (code) redirect(`/verify/${encodeURIComponent(code.trim().toUpperCase())}`);
  return (
    <>
      <PageHeader eyebrow="Verify" title="Verify a member" intro="Enter the member code printed on the ID card (for example PF-M-1001), or scan the QR code on the card." />
      <Container className="max-w-lg py-14">
        <form className="rounded-3xl bg-white p-6 ring-1 ring-brand/10">
          <label className="block">
            <span className="text-sm font-semibold">Member code</span>
            <input name="code" required placeholder="PF-M-1001" className={inputCls} />
          </label>
          <button className="mt-4 w-full rounded-full bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-dark">Verify</button>
        </form>
      </Container>
    </>
  );
}
