import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";
import { site, whatsappLink } from "@/data/site";
import { Section, SectionHeading } from "./ui";
import VolunteerForm from "./VolunteerForm";
import WhatsAppIcon from "./WhatsAppIcon";

type Item = {
  icon: LucideIcon | ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

export default function Contact() {
  const { contact } = site;
  const items: Item[] = [
    { icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}` },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: contact.whatsappDisplay,
      href: whatsappLink("Namaste Pavitraan Foundation!"),
      external: true,
    },
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPin, label: "Address", value: contact.address },
  ];

  return (
    <Section id="contact">
      <SectionHeading id="contact" title={contact.title} intro={contact.intro} />
      <div className="grid gap-8 md:grid-cols-2">
        <ul className="space-y-3">
          {items.map(({ icon: Icon, label, value, href, external }) => {
            const inner = (
              <>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-light text-brand">
                  <Icon className="h-5 w-5" />
                </span>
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
                  <a
                    href={href}
                    className={`${cls} transition hover:ring-brand/30`}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <VolunteerForm />
      </div>
    </Section>
  );
}
