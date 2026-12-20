import { createClient } from "@/lib/supabase/client";

const BUCKET = "request-attachments";

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "application/pdf": "pdf",
};

// Nag-a-upload sa pribadong storage sa incoming/<session>/<random>.<ext>.
// Ang pangalan ay random para hindi mahulaan at para walang personal na pangalan sa path.
// Ang mensahe ng error ay susi ng salin.
export async function uploadRequirementFile(
  session: string,
  file: File,
  mime: string
): Promise<string> {
  const supabase = createClient();
  const extension = EXTENSIONS[mime] ?? "bin";
  const path = `incoming/${session}/${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { contentType: mime, upsert: false });

  if (error) {
    console.error("Storage error:", error.message);
    throw new Error("upload.error.failed");
  }

  return path;
}
