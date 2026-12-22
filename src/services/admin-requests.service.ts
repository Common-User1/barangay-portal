import { createClient } from "@/lib/supabase/client";
import type { RequestStatus } from "@/constants/status";
import type {
  AdminRequestDetail,
  AdminRequestSummary,
  AdminEvent,
  RequestDocument,
  ReviewStatus,
} from "@/types/admin";
import type { DocumentRequirement } from "@/types/uploads";

type SummaryRow = {
  id: string;
  reference_no: string;
  full_name: string;
  status: RequestStatus;
  created_at: string;
  due_at: string | null;
  sla_started_at: string | null;
  sla_paused_at: string | null;
  document_types: { name: string } | null;
};

type DetailRow = SummaryRow & {
  address: string;
  contact_number: string;
  purpose: string;
  due_at: string | null;
  sla_started_at: string | null;
  sla_paused_at: string | null;
  document_type_id: string;
  needs_info_keys: string[] | null;
  payment_status: "unpaid" | "paid" | "waived";
  amount_paid: number | string | null;
  receipt_no: string | null;
  payment_note: string | null;
  paid_at: string | null;
  payment_by_name: string | null;
  pickup_date: string | null;
  pickup_note: string | null;
  released_at: string | null;
  released_to: string | null;
  released_to_type: "resident" | "representative" | null;
  released_id_checked: boolean | null;
  released_note: string | null;
  released_by_name: string | null;
  certificate_code: string | null;
  issued_at: string | null;
  issued_by_name: string | null;
  revoked_at: string | null;
  revoked_by_name: string | null;
  revoked_reason: string | null;
  document_types: {
    name: string;
    fee: number;
    requirements: string[];
  } | null;
};

type DocumentRow = {
  id: string;
  requirement_key: string;
  file_path: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  review_status: ReviewStatus;
  review_note: string | null;
  reviewed_by_name: string | null;
  reviewed_at: string | null;
  created_at: string;
};

type RequirementRow = {
  requirement_key: string;
  mode: "upload" | "in_person";
  is_required: boolean;
  sort_order: number;
};

type EventRow = {
  id: string;
  action: string;
  detail: string | null;
  actor_name: string | null;
  actor_role: string | null;
  created_at: string;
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
    .select(
      "id, reference_no, full_name, status, created_at, due_at, sla_started_at, sla_paused_at, document_types(name)"
    )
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
    dueAt: row.due_at,
    slaStartedAt: row.sla_started_at,
    slaPausedAt: row.sla_paused_at,
  }));
}

export async function getRequestDetail(
  id: string
): Promise<AdminRequestDetail | null> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("requests")
    .select(
      "id, reference_no, full_name, address, contact_number, purpose, status, created_at, due_at, sla_started_at, sla_paused_at, document_type_id, needs_info_keys, payment_status, amount_paid, receipt_no, payment_note, paid_at, payment_by_name, pickup_date, pickup_note, released_at, released_to, released_to_type, released_id_checked, released_note, released_by_name, certificate_code, issued_at, issued_by_name, revoked_at, revoked_by_name, revoked_reason, document_types(name, fee, requirements)"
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

  const { data: documentData, error: documentError } = await supabase
    .from("request_documents")
    .select(
      "id, requirement_key, file_path, file_name, mime_type, size_bytes, review_status, review_note, reviewed_by_name, reviewed_at, created_at"
    )
    .eq("request_id", id)
    .order("created_at", { ascending: true });

  if (documentError) {
    console.error("Supabase error:", documentError.message);
    throw new Error("error.requestDetail");
  }

  const { data: requirementData, error: requirementError } = await supabase
    .from("document_requirements")
    .select("requirement_key, mode, is_required, sort_order")
    .eq("document_type_id", row.document_type_id)
    .eq("mode", "upload")
    .order("sort_order", { ascending: true });

  if (requirementError) {
    console.error("Supabase error:", requirementError.message);
    throw new Error("error.requestDetail");
  }

  const { data: eventData, error: eventError } = await supabase
    .from("request_events")
    .select("id, action, detail, actor_name, actor_role, created_at")
    .eq("request_id", id)
    .order("created_at", { ascending: true });

  if (eventError) {
    console.error("Supabase error:", eventError.message);
    throw new Error("error.requestHistory");
  }

  const events: AdminEvent[] = ((eventData ?? []) as EventRow[]).map((event) => ({
    id: event.id,
    action: event.action,
    detail: event.detail,
    actorName: event.actor_name,
    actorRole: event.actor_role,
    createdAt: event.created_at,
  }));

  const documents: RequestDocument[] = ((documentData ?? []) as DocumentRow[]).map(
    (doc) => ({
      id: doc.id,
      requirementKey: doc.requirement_key,
      filePath: doc.file_path,
      fileName: doc.file_name,
      mimeType: doc.mime_type,
      sizeBytes: doc.size_bytes,
      reviewStatus: doc.review_status,
      reviewNote: doc.review_note,
      reviewedByName: doc.reviewed_by_name,
      reviewedAt: doc.reviewed_at,
      createdAt: doc.created_at,
    })
  );

  const uploadRequirements: DocumentRequirement[] = (
    (requirementData ?? []) as RequirementRow[]
  ).map((req) => ({
    key: req.requirement_key,
    mode: req.mode,
    isRequired: req.is_required,
    sortOrder: req.sort_order,
  }));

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
    documentTypeId: row.document_type_id,
    documents,
    uploadRequirements,
    needsInfoKeys: row.needs_info_keys ?? [],
    payment: {
      status: row.payment_status,
      amount: row.amount_paid === null ? null : Number(row.amount_paid),
      receiptNo: row.receipt_no,
      note: row.payment_note,
      paidAt: row.paid_at,
      recordedByName: row.payment_by_name,
    },
    pickup: { date: row.pickup_date, note: row.pickup_note },
    release: {
      at: row.released_at,
      to: row.released_to,
      toType: row.released_to_type,
      idChecked: row.released_id_checked === true,
      note: row.released_note,
      byName: row.released_by_name,
    },
    events,
    certificate: {
      code: row.certificate_code,
      issuedAt: row.issued_at,
      issuedByName: row.issued_by_name,
      revokedAt: row.revoked_at,
      revokedByName: row.revoked_by_name,
      revokedReason: row.revoked_reason,
    },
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
  comment: string,
  requirements: string[] = []
) {
  const supabase = createClient();

  const { error } = await supabase.rpc("transition_request", {
    p_request_id: id,
    p_to: status,
    p_comment: comment.trim() || null,
    p_requirements: status === "needs_info" ? requirements : null,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "42501") throw new Error("error.noPermission");
    if (error.code === "55000") {
      if (error.message.includes("Payment")) throw new Error("error.paymentRequired");
      if (error.message.includes("pickup")) throw new Error("error.pickupRequired");
      if (error.message.includes("certificate")) throw new Error("error.certificateRequired");
      throw new Error("error.documentsNotAccepted");
    }
    if (error.code === "23514") throw new Error("error.invalidTransition");
    if (error.code === "22023") {
      throw new Error(
        error.message.includes("Select at least one")
          ? "review.needsInfo.selectItems"
          : "review.comment.required"
      );
    }
    throw new Error("error.updateStatus");
  }
}

// Desisyon ng staff sa isang file
export async function reviewDocument(
  documentId: string,
  decision: "accepted" | "rejected",
  note: string
) {
  const supabase = createClient();

  const { error } = await supabase.rpc("review_document", {
    p_document_id: documentId,
    p_decision: decision,
    p_note: note.trim() || null,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "42501") throw new Error("error.noPermission");
    if (error.code === "22023") throw new Error("docs.note.required");
    throw new Error("error.documentReview");
  }
}

// Maikling-buhay na link (60 segundo) para mabuksan ng staff ang pribadong file
export async function getDocumentUrl(path: string) {
  const supabase = createClient();

  const { data, error } = await supabase.storage
    .from("request-attachments")
    .createSignedUrl(path, 60);

  if (error || !data) {
    console.error("Storage error:", error?.message);
    throw new Error("docs.openError");
  }

  return data.signedUrl;
}

// Pagtatala ng bayad (paid, waived, o unpaid)
export async function recordPayment(
  requestId: string,
  input: {
    status: "unpaid" | "paid" | "waived";
    amount: number | null;
    receiptNo: string;
    note: string;
  }
) {
  const supabase = createClient();

  const { error } = await supabase.rpc("record_payment", {
    p_request_id: requestId,
    p_status: input.status,
    p_amount: input.status === "paid" ? input.amount : null,
    p_receipt_no: input.receiptNo.trim() || null,
    p_note: input.note.trim() || null,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "42501") throw new Error("error.noPermission");
    throw new Error("error.paymentSave");
  }
}

// Petsa at tala ng pickup
export async function setPickup(requestId: string, date: string, note: string) {
  const supabase = createClient();

  const { error } = await supabase.rpc("set_pickup", {
    p_request_id: requestId,
    p_date: date,
    p_note: note.trim() || null,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "42501") throw new Error("error.noPermission");
    if (error.code === "22023") throw new Error("validation.pickupDate");
    throw new Error("error.pickupSave");
  }
}

// Pagbibigay ng dokumento: sino ang kumuha at kumpirmasyon ng ID
export async function releaseRequest(
  requestId: string,
  input: {
    claimantName: string;
    claimantType: "resident" | "representative";
    note: string;
  }
) {
  const supabase = createClient();

  const { error } = await supabase.rpc("release_request", {
    p_request_id: requestId,
    p_claimant_name: input.claimantName,
    p_claimant_type: input.claimantType,
    p_id_checked: true,
    p_note: input.note.trim() || null,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "42501") throw new Error("error.noPermission");
    if (error.code === "23514") throw new Error("error.invalidTransition");
    throw new Error("error.releaseSave");
  }
}

// Pag-isyu ng sertipiko; ibinabalik ang code (pareho pa rin kapag inulit)
export async function issueCertificate(requestId: string): Promise<string> {
  const supabase = createClient();

  const { data, error } = await supabase.rpc("issue_certificate", {
    p_request_id: requestId,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "42501") throw new Error("error.noPermission");
    if (error.message.includes("revoked")) throw new Error("error.certificateRevoked");
    throw new Error("error.certificateIssue");
  }

  return data as string;
}

// Pagbawi ng sertipiko na may dahilan
export async function revokeCertificate(requestId: string, reason: string) {
  const supabase = createClient();

  const { error } = await supabase.rpc("revoke_certificate", {
    p_request_id: requestId,
    p_reason: reason.trim(),
  });

  if (error) {
    console.error("Supabase error:", error.message);
    if (error.code === "42501") throw new Error("error.noPermission");
    if (error.code === "22023") throw new Error("certpanel.reasonRequired");
    throw new Error("error.certificateRevoke");
  }
}
