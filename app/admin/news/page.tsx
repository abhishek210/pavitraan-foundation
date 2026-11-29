import { NewsForm } from "@/components/AdminForms";
import { ActionButton } from "@/components/forms";
import { PageTitle } from "@/components/Workspace";
import { EditLink, Pill, Table, Td } from "@/components/admin-ui";
import { deleteNews } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { fmtDate } from "@/lib/format";
import type { NewsItem } from "@/lib/types";

export default async function NewsAdmin({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  await requireRole(["admin", "coordinator"]);
  const { edit } = await searchParams;
  const { data } = await db().from("news").select("*").order("published_at", { ascending: false });
  const list = (data as NewsItem[]) ?? [];
  const editing = edit ? list.find((n) => n.id === edit) ?? null : null;
  return (
    <>
      <PageTitle>News</PageTitle>
      <div className="mb-8" id="form"><NewsForm key={editing?.id ?? "new"} n={editing} /></div>
      <Table head={["Title", "Date", "Status", ""]} empty={list.length === 0}>
        {list.map((n) => (
          <tr key={n.id}>
            <Td><span className="font-semibold">{n.title}</span><span className="block text-xs text-muted">{n.category}</span></Td>
            <Td>{fmtDate(n.published_at)}</Td>
            <Td><Pill tone={n.is_published ? "green" : "grey"}>{n.is_published ? "published" : "draft"}</Pill></Td>
            <Td><div className="flex gap-2"><EditLink href={`/admin/news?edit=${n.id}#form`} /><ActionButton action={deleteNews} fields={{ id: n.id }} confirm="Delete?">Delete</ActionButton></div></Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
