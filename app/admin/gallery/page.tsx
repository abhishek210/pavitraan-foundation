import { GalleryForm } from "@/components/AdminForms";
import { ActionButton } from "@/components/forms";
import Img from "@/components/Img";
import { PageTitle } from "@/components/Workspace";
import { EditLink, Pill } from "@/components/admin-ui";
import { deleteGallery } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { youtubeId } from "@/lib/format";
import type { GalleryItem } from "@/lib/types";

export default async function GalleryAdmin({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  await requireRole(["admin", "coordinator"]);
  const { edit } = await searchParams;
  const { data } = await db().from("gallery").select("*").order("created_at", { ascending: false });
  const list = (data as GalleryItem[]) ?? [];
  const editing = edit ? list.find((g) => g.id === edit) ?? null : null;
  return (
    <>
      <PageTitle>Gallery</PageTitle>
      <div className="mb-8" id="form"><GalleryForm key={editing?.id ?? "new"} g={editing} /></div>
      {list.length === 0 ? (
        <p className="text-muted">No photos or videos yet.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {list.map((g) => {
            const yt = youtubeId(g.youtube_url);
            const thumb = g.kind === "video" && yt ? `https://img.youtube.com/vi/${yt}/hqdefault.jpg` : g.image_url;
            return (
              <li key={g.id} className="overflow-hidden rounded-2xl bg-white ring-1 ring-brand/10">
                {thumb && <Img src={thumb} alt={g.title} className="aspect-[4/3] w-full object-cover" />}
                <div className="space-y-2 p-3">
                  <p className="text-sm font-semibold">{g.title}</p>
                  <p className="text-xs text-muted">{g.kind}{g.album && ` · ${g.album}`} {!g.is_published && <Pill tone="grey">hidden</Pill>}</p>
                  <div className="flex flex-wrap gap-2"><EditLink href={`/admin/gallery?edit=${g.id}#form`} /><ActionButton action={deleteGallery} fields={{ id: g.id }} confirm="Delete?">Delete</ActionButton></div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
