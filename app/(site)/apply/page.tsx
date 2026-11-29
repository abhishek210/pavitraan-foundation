import type { Metadata } from "next";
import { Clock, HandHeart, PawPrint } from "lucide-react";
import { ApplyForm } from "@/components/PublicForms";
import { Container, PageHeader } from "@/components/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/data/site";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Join Us | Pavitraan Foundation" };

const ways = [
  { icon: HandHeart, title: "Help people", text: "Food and clothes drives, supporting families in hard times." },
  { icon: PawPrint, title: "Care for animals", text: "Feeding rounds, rescue and getting injured animals treated." },
  { icon: Clock, title: "Any amount of time", text: "A few hours a month is enough. Tell us when you are free." },
];

export default async function ApplyPage() {
  const st = await getSettings();
  return (
    <>
      <PageHeader eyebrow="Join us" title="Become a volunteer or member" intro="Fill in the form and our team will contact you. Once approved, you get a member code, ID card and certificate." />
      <Container className="grid gap-10 py-14 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          {ways.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-brand/10">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-light text-brand">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-bold text-brand">{title}</h2>
                <p className="text-muted">{text}</p>
              </div>
            </div>
          ))}
          <a
            href={whatsappLink(st.whatsapp, `Namaste ${st.org_name}! I would like to join as a volunteer.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#1a7f4b] px-6 py-3 font-semibold text-white hover:bg-[#156a3e]"
          >
            <WhatsAppIcon />
            Or message us on WhatsApp
          </a>
        </div>
        <ApplyForm />
      </Container>
    </>
  );
}
