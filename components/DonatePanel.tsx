import { ShieldCheck, Smartphone, FileText } from "lucide-react";
import { site, upiLink, whatsappLink } from "@/data/site";
import type { Settings } from "@/lib/types";
import CopyButton from "./CopyButton";
import WhatsAppIcon from "./WhatsAppIcon";
import Img from "./Img";
import { btnPrimary } from "./ui";

export default function DonatePanel({ st, campaign }: { st: Settings; campaign?: string }) {
  const message = campaign
    ? `Namaste ${st.org_name}! I have just donated towards "${campaign}". Sharing the screenshot here.`
    : site.donateWhatsappMessage;
  return (
    <div className="mx-auto w-full max-w-md rounded-[2rem] bg-cream p-6 text-center shadow-xl ring-1 ring-brand/10 sm:p-8">
      <div className="mx-auto w-full max-w-[18rem] rounded-2xl bg-white p-3 ring-1 ring-brand/10">
        <Img src={st.upi_qr_url} alt={`UPI QR code to donate to ${st.org_name}`} className="h-auto w-full" />
      </div>

      <p className="mt-6 text-sm font-medium text-muted">UPI ID</p>
      <div className="mt-2 flex items-center justify-between gap-3 rounded-full border border-brand/15 bg-white py-1.5 pl-5 pr-1.5">
        <span className="truncate font-semibold text-brand" title={st.upi_id}>{st.upi_id}</span>
        <CopyButton text={st.upi_id} />
      </div>

      <a href={upiLink(st.upi_id, st.org_name)} className={`${btnPrimary} mt-5 w-full md:hidden`}>
        <Smartphone className="h-5 w-5" aria-hidden />
        Pay via UPI
      </a>
      <p className="mt-3 hidden text-sm text-muted md:block">On a phone? Open this page there to pay directly with a UPI app.</p>

      <div className="mt-6 rounded-2xl bg-accent-light p-4 text-left text-[15px] leading-relaxed text-brand-dark">
        {site.donateNote}
      </div>

      <a
        href={whatsappLink(st.whatsapp, message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1a7f4b] px-6 py-3 font-semibold text-white transition hover:bg-[#156a3e]"
      >
        <WhatsAppIcon />
        Share screenshot on WhatsApp
      </a>

      <p className="mt-4 flex items-start gap-2 text-left text-sm text-muted">
        <FileText className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        Need a donation receipt? Send your full name, address and PAN along with the screenshot, and we will email or WhatsApp it to you.
      </p>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted">
        <ShieldCheck className="h-4 w-4" aria-hidden />
        Payments go directly to our UPI account
      </p>
    </div>
  );
}
