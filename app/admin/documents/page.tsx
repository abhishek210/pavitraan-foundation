import { DocumentForm } from "@/components/AdminForms";
import { ActionButton } from "@/components/forms";
import { PageTitle } from "@/components/Workspace";
import { EditLink, PdfLink, Table, Td } from "@/components/admin-ui";
import { deleteDocument } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { getDocuments } from "@/lib/data";

export default async function DocumentsAdmin({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  await requireRole(["admin"]);
  const { edit } = await searchParams;
  const list = await getDocuments();
  const editing = edit ? list.find((d) => d.id === edit) ?? null : null;
  return (
    <>
      <PageTitle>Documents</PageTitle>
      <div className="mb-8" id="form"><DocumentForm key={editing?.id ?? "new"} d={editing} /></div>
      <Table head={["Title", "Category", "Year", ""]} empty={list.length === 0}>
        {list.map((d) => (
          <tr key={d.id}>
            <Td className="font-semibold">{d.title}</Td>
            <Td>{d.category}</Td>
            <Td>{d.year}</Td>
            <Td><div className="flex gap-2"><PdfLink href={d.file_url}>Open</PdfLink><EditLink href={`/admin/documents?edit=${d.id}#form`} /><ActionButton action={deleteDocument} fields={{ id: d.id }} confirm="Delete?">Delete</ActionButton></div></Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
