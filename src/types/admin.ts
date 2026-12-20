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
  history: AdminHistoryEntry[];
};
