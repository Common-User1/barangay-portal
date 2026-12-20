import { createClient } from "@/lib/supabase/client";
import type { UploadedFilePayload } from "@/types/uploads";

// Mga susi ng requirement na hinihiling ng barangay (walang personal na datos)
export async function getMissingRequirements(
  referenceNo: string
): Promise<string[]> {
  const supabase = createClient();

  const { data, error } = await supabase.rpc("get_missing_requirements", {
    p_reference_no: referenceNo,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("action.required.loadError");
  }

  return (data as string[] | null) ?? [];
}

// Ipinapadala ang mga hiniling na file. Ang may-ari (naka-login) ay hindi na kailangan ng mobile number.
// Ang mga mensahe ng error ay mga susi ng salin.
export async function attachDocuments(
  referenceNo: string,
  contactNumber: string | null,
  uploadSession: string | null,
  files: UploadedFilePayload[]
) {
  const supabase = createClient();

  const { data, error } = await supabase.rpc("attach_documents", {
    p_reference_no: referenceNo,
    p_contact_number: contactNumber ?? "",
    p_upload_session: uploadSession,
    p_files: files,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "23502") throw new Error("error.missingRequirements");
    throw new Error("error.attachFailed");
  }

  switch (data) {
    case "ok":
      return;
    case "locked":
      throw new Error("error.attachLocked");
    case "not_needed":
      throw new Error("error.attachNotNeeded");
    default:
      throw new Error("error.attachDenied");
  }
}
