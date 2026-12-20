import { createClient } from "@/lib/supabase/client";
import { PRIVACY_NOTICE_VERSION } from "@/constants/privacy";
import type { RequestFormValues } from "@/lib/validations/request";
import type { RequestStatus } from "@/constants/status";
import type { TrackedRequest } from "@/types/request";
import type { UploadedFilePayload } from "@/types/uploads";

// Ang mga mensahe ng error ay mga susi ng salin ("error.*"), isinasalin sa screen.
// Ang pagsusumite ay dumadaan sa submit_request ng database, na sumusuri ng consent,
// honeypot, at limitasyon, at gumagawa ng reference number.
export async function createRequest(
  values: RequestFormValues,
  extras: { uploadSession: string | null; files: UploadedFilePayload[] } = {
    uploadSession: null,
    files: [],
  }
) {
  const supabase = createClient();

  const { data, error } = await supabase.rpc("submit_request", {
    p_document_type_id: values.documentTypeId,
    p_full_name: values.fullName,
    p_address: values.address,
    p_contact_number: values.contactNumber,
    p_purpose: values.purpose,
    p_consent: values.consent,
    p_consent_version: PRIVACY_NOTICE_VERSION,
    p_website: values.website ?? "",
    p_upload_session: extras.uploadSession,
    p_files: extras.files,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "54000") throw new Error("error.tooManyRequests");
    if (error.code === "23502") throw new Error("error.missingRequirements");
    throw new Error("error.submitFailed");
  }

  return { referenceNo: data as string };
}

type TrackedRequestRow = {
  reference_no: string;
  status: RequestStatus;
  created_at: string;
  document_name: string;
  history: {
    status: RequestStatus;
    comment: string | null;
    created_at: string;
  }[];
};

export async function getRequestByReference(
  referenceNo: string
): Promise<TrackedRequest | null> {
  const supabase = createClient();

  const { data, error } = await supabase.rpc("get_request_by_reference", {
    p_reference_no: referenceNo,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("error.statusFetch");
  }

  if (!data) return null;

  const row = data as TrackedRequestRow;

  return {
    referenceNo: row.reference_no,
    status: row.status,
    createdAt: row.created_at,
    documentName: row.document_name,
    history: row.history.map((entry) => ({
      status: entry.status,
      comment: entry.comment,
      createdAt: entry.created_at,
    })),
  };
}
