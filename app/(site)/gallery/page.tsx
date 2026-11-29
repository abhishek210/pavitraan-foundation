import type { Metadata } from "next";
import Img from "@/components/Img";
import { Container, Empty, PageHeader } from "@/components/site";
import { getGallery } from "@/lib/data";
import { youtubeId } from "@/lib/format";

export const metadata: Metadata = { title: "Gallery | Pavitraan Foundation" };

export default async function GalleryPage() {
  const items = await getGallery();
  return (
    <>
      <PageHeader eyebrow="Gallery" title="Moments from the field" />
      <Container className="py-14">
        {items.length === 0 ? (
          <Empty>Photos and videos from our work will appear here soon.</Empty>
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((g) => {
              const yt = g.kind === "video" ? youtubeId(g.youtube_url) : null;
              return (
                <li key={g.id} className="overflow-hidden rounded-3xl bg-white ring-1 ring-brand/10">
                  {yt ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${yt}`}
                      title={g.title}
                      loading="lazy"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="aspect-video w-full"
                    />
                  ) : g.image_url ? (
                    <Img src={g.image_url} alt={g.title} className="aspect-[4/3] w-full object-cover" />
                  ) : null}
                  <div className="p-4">
                    <p className="font-semibold text-brand">{g.title}</p>
                    {g.album && <p className="text-sm text-muted">{g.album}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Container>
    </>
  );
}
