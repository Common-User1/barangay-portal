import type { MessageKey } from "@/i18n/messages";

export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const MAX_FILES_PER_REQUIREMENT = 3;
export const ACCEPTED_MIME = ["image/jpeg", "image/png", "application/pdf"];

export type DetectedType = "image/jpeg" | "image/png" | "application/pdf";

// Tinitingnan ang aktuwal na unang bytes ng file, hindi lang ang idineklarang uri.
// Pinakamainam na pagsusuri ito sa browser; ang bucket ay sumusuri rin sa server.
export async function detectFileType(file: File): Promise<DetectedType | null> {
  const header = new Uint8Array(await file.slice(0, 8).arrayBuffer());

  if (header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    header[0] === 0x89 &&
    header[1] === 0x50 &&
    header[2] === 0x4e &&
    header[3] === 0x47
  ) {
    return "image/png";
  }
  if (
    header[0] === 0x25 &&
    header[1] === 0x50 &&
    header[2] === 0x44 &&
    header[3] === 0x46
  ) {
    return "application/pdf";
  }
  return null;
}

export type TypeCheck =
  | { ok: true; type: DetectedType }
  | { ok: false; errorKey: MessageKey };

export async function checkFileType(file: File): Promise<TypeCheck> {
  const detected = await detectFileType(file);

  if (!detected) {
    const declaredOk = ACCEPTED_MIME.includes(file.type);
    return {
      ok: false,
      errorKey: declaredOk ? "upload.error.signature" : "upload.error.type",
    };
  }

  return { ok: true, type: detected };
}
