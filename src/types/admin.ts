import type { RequestStatus } from "@/constants/status";
import type { TrackedHistoryEntry } from "@/types/request";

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
  history: AdminHistoryEntry[];
};
