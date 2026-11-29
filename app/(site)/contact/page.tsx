import type { Metadata } from "next";
import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";
import { ContactForm } from "@/components/PublicForms";
import { Container, PageHeader } from "@/components/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/data/site";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | Pavitraan Foundation" };

export default async function ContactPage() {
  const st = await getSettings();
  const items: { icon: LucideIcon | ComponentType<{ className?: string }>; label: string; value: string; href?: string; external?: boolean }[] = [
    { icon: Phone, label: "Phone", value: st.phone, href: `tel:${st.phone.replace(/[^\d+]/g, "")}` },
    { icon: WhatsAppIcon, label: "WhatsApp", value: st.phone, href: whatsappLink(st.whatsapp, `Namaste ${st.org_name}!`), external: true },
    { icon: Mail, label: "Email", value: st.email, href: `mailto:${st.email}` },
    { icon: MapPin, label: "Address", value: st.address },
  ];
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch" intro="Want to help, need help, or have a question? Reach out any way you like." />
      <Container className="grid gap-8 py-14 md:grid-cols-2">
        <ul className="space-y-3">
          {items.map(({ icon: Icon, label, value, href, external }) => {
            const inner = (
              <>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-light text-brand"><Icon className="h-5 w-5" /></span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-muted">{label}</span>
                  <span className="block break-words font-semibold text-ink">{value}</span>
                </span>
              </>
            );
            const cls = "flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-brand/10";
            return (
              <li key={label}>
                {href ? (
                  <a href={href} className={`${cls} hover:ring-brand/30`} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <ContactForm />
      </Container>
    </>
  );
}
