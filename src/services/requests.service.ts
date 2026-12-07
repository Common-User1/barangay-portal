import { createClient } from "@/lib/supabase/client";
import type { RequestFormValues } from "@/lib/validations/request";
import type { RequestStatus } from "@/constants/status";
import type { TrackedRequest } from "@/types/request";

function generateReferenceNo() {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BRG-${Date.now().toString().slice(-6)}-${random}`;
}

// Ang mga mensahe ng error ay mga susi ng salin ("error.*"), isinasalin sa screen
export async function createRequest(values: RequestFormValues) {
  const supabase = createClient();
  const referenceNo = generateReferenceNo();

  // Kung naka-login ang user, iuugnay ang request sa account niya
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase.from("requests").insert({
    reference_no: referenceNo,
    document_type_id: values.documentTypeId,
    full_name: values.fullName,
    address: values.address,
    contact_number: values.contactNumber,
    purpose: values.purpose,
    user_id: user?.id ?? null,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("error.submitFailed");
  }

  return { referenceNo };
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
