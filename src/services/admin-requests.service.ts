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
  due_at: string | null;
  sla_started_at: string | null;
  sla_paused_at: string | null;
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
  actor_name: string | null;
  actor_role: string | null;
  action: string;
};

// Ang mga mensahe ng error ay mga susi ng salin ("error.*"), isinasalin sa screen
export async function listRequests(): Promise<AdminRequestSummary[]> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("requests")
    .select("id, reference_no, full_name, status, created_at, document_types(name)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("error.listRequests");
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
      "id, reference_no, full_name, address, contact_number, purpose, status, created_at, due_at, sla_started_at, sla_paused_at, document_types(name, fee, requirements)"
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("error.requestDetail");
  }

  if (!data) return null;

  const row = data as unknown as DetailRow;

  const { data: historyData, error: historyError } = await supabase
    .from("request_history")
    .select("status, comment, created_at, actor_name, actor_role, action")
    .eq("request_id", id)
    .order("created_at", { ascending: true });

  if (historyError) {
    console.error("Supabase error:", historyError.message);
    throw new Error("error.requestHistory");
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
    dueAt: row.due_at,
    slaStartedAt: row.sla_started_at,
    slaPausedAt: row.sla_paused_at,
    history: history.map((entry) => ({
      status: entry.status,
      comment: entry.comment,
      createdAt: entry.created_at,
      actorName: entry.actor_name,
      actorRole: entry.actor_role,
      action: entry.action,
    })),
  };
}

// Ang pagpapalit ng status ay dumadaan sa transition_request ng database,
// na sumusuri sa mga patakaran at nagtatala kung sino ang gumawa.
export async function updateRequestStatus(
  id: string,
  status: RequestStatus,
  comment: string
) {
  const supabase = createClient();

  const { error } = await supabase.rpc("transition_request", {
    p_request_id: id,
    p_to: status,
    p_comment: comment.trim() || null,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "42501") throw new Error("error.noPermission");
    if (error.code === "22023") throw new Error("review.comment.required");
    if (error.code === "23514") throw new Error("error.invalidTransition");
    throw new Error("error.updateStatus");
  }
}
