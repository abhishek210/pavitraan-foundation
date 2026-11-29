import { EventForm } from "@/components/AdminForms";
import { ActionButton } from "@/components/forms";
import { PageTitle } from "@/components/Workspace";
import { EditLink, Pill, Table, Td } from "@/components/admin-ui";
import { deleteEvent } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { getEvents } from "@/lib/data";
import { fmtDateTime } from "@/lib/format";

export default async function EventsAdmin({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  await requireRole(["admin", "coordinator"]);
  const { edit } = await searchParams;
  const list = await getEvents();
  const editing = edit ? list.find((e) => e.id === edit) ?? null : null;
  return (
    <>
      <PageTitle>Events</PageTitle>
      <div className="mb-8" id="form"><EventForm key={editing?.id ?? "new"} e={editing} /></div>
      <Table head={["Event", "When", "Status", ""]} empty={list.length === 0}>
        {list.map((e) => (
          <tr key={e.id}>
            <Td><span className="font-semibold">{e.title}</span><span className="block text-xs text-muted">{e.location}</span></Td>
            <Td>{fmtDateTime(e.starts_at)}</Td>
            <Td><Pill tone={e.status === "upcoming" ? "green" : e.status === "held" ? "gold" : "grey"}>{e.status}</Pill></Td>
            <Td><div className="flex gap-2"><EditLink href={`/admin/events?edit=${e.id}#form`} /><ActionButton action={deleteEvent} fields={{ id: e.id }} confirm="Delete?">Delete</ActionButton></div></Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
