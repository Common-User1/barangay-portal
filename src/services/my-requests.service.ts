import { createClient } from "@/lib/supabase/client";
import type { RequestStatus } from "@/constants/status";
import type { MyRequestSummary } from "@/types/my-request";

type Row = {
  reference_no: string;
  status: RequestStatus;
  created_at: string;
  document_types: { name: string } | null;
};

// Mga request lang ng naka-login na user (kahit staff, sarili niya lang)
export async function listMyRequests(): Promise<MyRequestSummary[]> {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("requests")
    .select("reference_no, status, created_at, document_types(name)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("Hindi makuha ang mga request mo. Subukan ulit mamaya.");
  }

  const rows = (data ?? []) as unknown as Row[];

  return rows.map((row) => ({
    referenceNo: row.reference_no,
    documentName: row.document_types?.name ?? "",
    status: row.status,
    createdAt: row.created_at,
  }));
}
