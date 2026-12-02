import { createClient } from "@/lib/supabase/client";
import type { RequestStatus } from "@/constants/status";
import type {
  AdminRequestDetail,
  AdminRequestSummary,
} from "@/types/admin";

type SummaryRow = {
  id: string;
  reference_no: string;
  full_name: string;
  status: RequestStatus;
  created_at: string;
  document_types: { name: string } | null;
};

type DetailRow = SummaryRow & {
  address: string;
  contact_number: string;
  purpose: string;
  document_types: {
    name: string;
    fee: number;
    requirements: string[];
  } | null;
};

type HistoryRow = {
  status: RequestStatus;
  comment: string | null;
  created_at: string;
};

export async function listRequests(): Promise<AdminRequestSummary[]> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("requests")
    .select("id, reference_no, full_name, status, created_at, document_types(name)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("Hindi makuha ang listahan ng request. Subukan ulit.");
  }

  const rows = (data ?? []) as unknown as SummaryRow[];

  return rows.map((row) => ({
    id: row.id,
    referenceNo: row.reference_no,
    fullName: row.full_name,
    documentName: row.document_types?.name ?? "",
    status: row.status,
    createdAt: row.created_at,
  }));
}

export async function getRequestDetail(
  id: string
): Promise<AdminRequestDetail | null> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("requests")
    .select(
      "id, reference_no, full_name, address, contact_number, purpose, status, created_at, document_types(name, fee, requirements)"
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("Hindi makuha ang detalye ng request. Subukan ulit.");
  }

  if (!data) return null;

  const row = data as unknown as DetailRow;

  const { data: historyData, error: historyError } = await supabase
    .from("request_history")
    .select("status, comment, created_at")
    .eq("request_id", id)
    .order("created_at", { ascending: true });

  if (historyError) {
    console.error("Supabase error:", historyError.message);
    throw new Error("Hindi makuha ang kasaysayan ng request. Subukan ulit.");
  }

  const history = (historyData ?? []) as HistoryRow[];

  return {
    id: row.id,
    referenceNo: row.reference_no,
    fullName: row.full_name,
    address: row.address,
    contactNumber: row.contact_number,
    purpose: row.purpose,
    documentName: row.document_types?.name ?? "",
    fee: row.document_types?.fee ?? 0,
    requirements: row.document_types?.requirements ?? [],
    status: row.status,
    createdAt: row.created_at,
    history: history.map((entry) => ({
      status: entry.status,
      comment: entry.comment,
      createdAt: entry.created_at,
    })),
  };
}

export async function updateRequestStatus(
  id: string,
  status: RequestStatus,
  comment: string
) {
  const supabase = createClient();

  const { error } = await supabase.rpc("update_request_status", {
    p_request_id: id,
    p_status: status,
    p_comment: comment.trim() || null,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "42501") {
      throw new Error("Walang pahintulot ang account mo para sa aksyong ito.");
    }
    throw new Error("Hindi na-update ang status. Subukan ulit.");
  }
}
