import type { RequestStatus } from "@/constants/status";
import type { TrackedHistoryEntry } from "@/types/request";
import type { DocumentRequirement } from "@/types/uploads";

export type AdminRequestSummary = {
  id: string;
  referenceNo: string;
  fullName: string;
  documentName: string;
  status: RequestStatus;
  createdAt: string;
  // Processing clock (para sa mga indikasyon ng takdang oras)
  dueAt: string | null;
  slaStartedAt: string | null;
  slaPausedAt: string | null;
};

// Talaan ng aktibidad para sa staff: kasama kung sino ang gumawa ng aksyon
export type AdminHistoryEntry = TrackedHistoryEntry & {
  actorName: string | null;
  actorRole: string | null;
  action: string;
};

export type ReviewStatus = "pending" | "accepted" | "rejected";

// Isang na-upload na file ng request
export type RequestDocument = {
  id: string;
  requirementKey: string;
  filePath: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  reviewStatus: ReviewStatus;
  reviewNote: string | null;
  reviewedByName: string | null;
  reviewedAt: string | null;
  createdAt: string;
};

export type PaymentStatus = "unpaid" | "paid" | "waived";

export type PaymentInfo = {
  status: PaymentStatus;
  amount: number | null;
  receiptNo: string | null;
  note: string | null;
  paidAt: string | null;
  recordedByName: string | null;
};

export type PickupInfo = {
  date: string | null;
  note: string | null;
};

export type ReleaseInfo = {
  at: string | null;
  to: string | null;
  toType: "resident" | "representative" | null;
  idChecked: boolean;
  note: string | null;
  byName: string | null;
};

// Mga aksyong hindi pagpapalit ng status (bayad, pickup)
export type AdminEvent = {
  id: string;
  action: string;
  detail: string | null;
  actorName: string | null;
  actorRole: string | null;
  createdAt: string;
};

export type CertificateInfo = {
  code: string | null;
  issuedAt: string | null;
  issuedByName: string | null;
  revokedAt: string | null;
  revokedByName: string | null;
  revokedReason: string | null;
};

export type AdminRequestDetail = AdminRequestSummary & {
  address: string;
  contactNumber: string;
  purpose: string;
  fee: number;
  requirements: string[];
  // Processing clock
  dueAt: string | null;
  slaStartedAt: string | null;
  slaPausedAt: string | null;
  // Mga file at mga requirement na ia-upload
  documentTypeId: string;
  documents: RequestDocument[];
  uploadRequirements: DocumentRequirement[];
  needsInfoKeys: string[];
  payment: PaymentInfo;
  pickup: PickupInfo;
  release: ReleaseInfo;
  events: AdminEvent[];
  certificate: CertificateInfo;
  history: AdminHistoryEntry[];
};
