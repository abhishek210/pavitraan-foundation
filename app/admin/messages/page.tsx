import { ActionButton } from "@/components/forms";
import { Card, PageTitle } from "@/components/Workspace";
import { Pill } from "@/components/admin-ui";
import { deleteMessage, toggleMessageRead } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { fmtDateTime } from "@/lib/format";
import { whatsappLink } from "@/data/site";
import type { Message } from "@/lib/types";

export default async function MessagesAdmin() {
  const me = await requireRole(["admin", "coordinator"]);
  const { data } = await db().from("messages").select("*").order("created_at", { ascending: false }).limit(200);
  const list = (data as Message[]) ?? [];
  return (
    <>
      <PageTitle>Messages</PageTitle>
      {list.length === 0 && <Card><p className="text-muted">No messages yet. Messages sent from the Contact page appear here.</p></Card>}
      <ul className="space-y-3">
        {list.map((m) => (
          <li key={m.id}>
            <Card className={m.is_read ? "opacity-80" : "ring-2 ring-accent/60"}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-brand">{m.name} {!m.is_read && <Pill tone="gold">NEW</Pill>}</p>
                  <p className="text-sm text-muted">{fmtDateTime(m.created_at)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <ActionButton action={toggleMessageRead} fields={{ id: m.id, is_read: m.is_read ? "false" : "true" }}>
                    {m.is_read ? "Mark unread" : "Mark read"}
                  </ActionButton>
                  {me.role === "admin" && <ActionButton action={deleteMessage} fields={{ id: m.id }} confirm="Delete?">Delete</ActionButton>}
                </div>
              </div>
              <p className="mt-3 whitespace-pre-line text-ink/90">{m.message}</p>
              <p className="mt-3 flex flex-wrap gap-3 text-sm">
                {m.phone && <a href={`tel:${m.phone}`} className="font-semibold text-brand underline">{m.phone}</a>}
                {m.phone && <a href={whatsappLink(m.phone.replace(/\D/g, "").length === 10 ? "91" + m.phone : m.phone, `Namaste ${m.name}, this is Pavitraan Foundation replying to your message.`)} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline">WhatsApp</a>}
                {m.email && <a href={`mailto:${m.email}`} className="font-semibold text-brand underline">{m.email}</a>}
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
