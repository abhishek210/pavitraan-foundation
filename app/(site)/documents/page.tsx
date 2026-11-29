import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { Container, Empty, PageHeader } from "@/components/site";
import { getDocuments } from "@/lib/data";

export const metadata: Metadata = { title: "Documents | Pavitraan Foundation" };

export default async function DocumentsPage() {
  const docs = await getDocuments();
  return (
    <>
      <PageHeader eyebrow="Documents" title="Certificates & reports" intro="Registration certificates, approvals and reports, published for transparency." />
      <Container className="py-14">
        {docs.length === 0 ? (
          <Empty>Documents will be published here soon.</Empty>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {docs.map((d) => (
              <li key={d.id}>
                <a href={d.file_url} target="_blank" rel="noopener noreferrer" className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-brand/10 hover:ring-brand/30">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-light text-brand">
                    <FileText className="h-6 w-6" aria-hidden />
                  </span>
                  <span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-[#9a6412]">{d.category}{d.year && ` · ${d.year}`}</span>
                    <span className="block font-bold text-brand">{d.title}</span>
                    {d.summary && <span className="mt-1 block text-sm text-muted">{d.summary}</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
