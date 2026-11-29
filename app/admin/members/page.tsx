import { MemberForm } from "@/components/AdminForms";
import { ActionButton } from "@/components/forms";
import { PageTitle } from "@/components/Workspace";
import { EditLink, PdfLink, Pill, ReadOnlyNote, Table, Td } from "@/components/admin-ui";
import { Avatar } from "@/components/site";
import { deleteMember } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { fmtDate } from "@/lib/format";
import type { Member } from "@/lib/types";

export default async function MembersPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  const me = await requireRole(["admin", "coordinator"]);
  const isAdmin = me.role === "admin";
  const { edit } = await searchParams;
  const { data } = await db().from("members").select("*").order("sort_order").order("created_at");
  const list = (data as Member[]) ?? [];
  const editing = isAdmin && edit ? list.find((m) => m.id === edit) ?? null : null;
  const teamLabel = { leadership: "Leadership", member: "Member", volunteer: "Volunteer" };

  return (
    <>
      <PageTitle>Members</PageTitle>
      {!isAdmin && <ReadOnlyNote />}
      <Table head={["Member", "Code", "Role", "Status", "Papers"]} empty={list.length === 0}>
        {list.map((m) => (
          <tr key={m.id}>
            <Td>
              <div className="flex items-center gap-3">
                <Avatar name={m.name} photo={m.photo_url} size="h-10 w-10 text-sm ring-2" />
                <span>
                  <span className="font-semibold">{m.name}</span>
                  <span className="block text-xs text-muted">{[m.city, m.phone].filter(Boolean).join(" · ")}</span>
                </span>
              </div>
            </Td>
            <Td>
              <span className="font-mono text-xs">{m.code}</span>
              <span className="block text-xs text-muted">since {fmtDate(m.joined_on)}</span>
            </Td>
            <Td>{m.designation}<span className="block text-xs text-muted">{teamLabel[m.team]}</span></Td>
            <Td>
              <Pill tone={m.status === "active" ? "green" : "grey"}>{m.status}</Pill>{" "}
              {m.is_public ? <Pill tone="gold">public</Pill> : null}
              {m.user_id ? <span className="mt-1 block text-xs text-muted">has login</span> : null}
            </Td>
            <Td>
              <div className="flex flex-wrap items-start gap-2">
                <PdfLink href={`/api/pdf/member/${m.code}/id-card`}>Card</PdfLink>
                <PdfLink href={`/api/pdf/member/${m.code}/certificate`}>Certificate</PdfLink>
                <PdfLink href={`/api/pdf/member/${m.code}/appointment`}>Letter</PdfLink>
                {isAdmin && <EditLink href={`/admin/members?edit=${m.id}#form`} />}
                {isAdmin && <ActionButton action={deleteMember} fields={{ id: m.id }} confirm="Delete member?">Delete</ActionButton>}
              </div>
            </Td>
          </tr>
        ))}
      </Table>
      {isAdmin && (
        <div className="mt-8" id="form">
          <MemberForm key={editing?.id ?? "new"} m={editing} />
        </div>
      )}
    </>
  );
}
