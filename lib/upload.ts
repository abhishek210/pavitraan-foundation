import "server-only";
import { db } from "@/lib/supabase/admin";
import { str } from "@/lib/forms";

const IMAGE = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const DOCS = [...IMAGE, "application/pdf"];

/**
 * Returns the URL for a file-or-link field: an uploaded file wins over a typed URL.
 * Field names: `${name}` (URL text) and `${name}_file` (file input).
 */
export async function fileOrUrl(
  fd: FormData,
  name: string,
  opts: { folder: string; allowPdf?: boolean; maxMb?: number },
): Promise<{ url: string | null; error?: string }> {
  const file = fd.get(`${name}_file`);
  if (file instanceof File && file.size > 0) {
    const allowed = opts.allowPdf ? DOCS : IMAGE;
    if (!allowed.includes(file.type)) return { url: null, error: `That file type is not allowed (${file.type || "unknown"}).` };
    const max = (opts.maxMb ?? 5) * 1024 * 1024;
    if (file.size > max) return { url: null, error: `File is too large (max ${opts.maxMb ?? 5} MB).` };
    const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `${opts.folder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const { error } = await db().storage.from("media").upload(path, file, { contentType: file.type, upsert: false });
    if (error) return { url: null, error: `Upload failed: ${error.message}` };
    return { url: db().storage.from("media").getPublicUrl(path).data.publicUrl };
  }
  const url = str(fd, name, 1000);
  if (url && !/^https?:\/\//i.test(url) && !url.startsWith("/")) return { url: null, error: "Links must start with https://" };
  return { url: url || null };
}
