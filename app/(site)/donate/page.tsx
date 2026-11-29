import type { Metadata } from "next";
import DonatePanel from "@/components/DonatePanel";
import { CampaignCard, Container, PageHeader } from "@/components/site";
import { getCampaigns, getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Donate | Pavitraan Foundation" };

export default async function DonatePage() {
  const [st, campaigns] = await Promise.all([getSettings(), getCampaigns()]);
  return (
    <>
      <PageHeader eyebrow="Donate" title="Give with any UPI app" intro="Every rupee goes towards food, care and help for people and animals in need. Scan the QR code, or tap Pay via UPI on your phone." />
      <Container className="grid items-start gap-10 py-14 lg:grid-cols-[1fr_1.2fr]">
        <DonatePanel st={st} />
        <div className="space-y-6">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-brand/10">
            <h2 className="text-xl font-bold text-brand">How it works</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink/85">
              <li>Scan the QR code or copy our UPI ID into any UPI app (GPay, PhonePe, Paytm, BHIM…).</li>
              <li>Enter the amount you wish to give and pay.</li>
              <li>Send the payment screenshot on WhatsApp so we can thank you.</li>
              <li>If you need a receipt, include your name, address and PAN — we record your gift and send you the receipt.</li>
            </ol>
          </div>
          {campaigns.length > 0 && (
            <div>
              <h2 className="mb-4 text-2xl font-bold text-brand">Open campaigns</h2>
              <ul className="grid gap-5 sm:grid-cols-2">{campaigns.map((c) => <CampaignCard key={c.id} c={c} />)}</ul>
            </div>
          )}
        </div>
      </Container>
    </>
  );
}
