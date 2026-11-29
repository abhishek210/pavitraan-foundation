import Image from "next/image";
import { ShieldCheck, Smartphone } from "lucide-react";
import { site, upiLink, whatsappLink } from "@/data/site";
import CopyButton from "./CopyButton";
import WhatsAppIcon from "./WhatsAppIcon";
import { Section, SectionHeading, btnPrimary } from "./ui";

export default function Donate() {
  const { donate } = site;
  return (
    <Section id="donate" className="bg-brand">
      <SectionHeading id="donate" title={donate.title} intro={donate.intro} light />

      <div className="mx-auto max-w-md rounded-[2rem] bg-cream p-6 text-center shadow-2xl sm:p-8">
        <div className="mx-auto w-full max-w-[18rem] rounded-2xl bg-white p-3 ring-1 ring-brand/10">
          <Image
            src={donate.qrImage}
            alt={`UPI QR code to donate to ${donate.payeeName}`}
            width={600}
            height={600}
            className="h-auto w-full"
          />
        </div>

        <p className="mt-6 text-sm font-medium text-muted">UPI ID</p>
        <div className="mt-2 flex items-center justify-between gap-3 rounded-full border border-brand/15 bg-white py-1.5 pl-5 pr-1.5">
          <span className="truncate font-semibold text-brand" title={donate.upiId}>
            {donate.upiId}
          </span>
          <CopyButton text={donate.upiId} />
        </div>

        <a href={upiLink()} className={`${btnPrimary} mt-5 w-full md:hidden`}>
          <Smartphone className="h-5 w-5" aria-hidden />
          Pay via UPI
        </a>
        <p className="mt-3 hidden text-sm text-muted md:block">
          On a phone? Open this page there to pay directly with a UPI app.
        </p>

        <div className="mt-6 rounded-2xl bg-accent-light p-4 text-left text-[15px] leading-relaxed text-brand-dark">
          {donate.note}
        </div>

        <a
          href={whatsappLink(donate.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1a7f4b] px-6 py-3 font-semibold text-white transition hover:bg-[#156a3e]"
        >
          <WhatsAppIcon />
          Share screenshot on WhatsApp
        </a>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-muted">
          <ShieldCheck className="h-4 w-4" aria-hidden />
          Payments go directly to our UPI account
        </p>
      </div>
    </Section>
  );
}
