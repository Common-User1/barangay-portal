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

export type AdminRequestDetail = AdminRequestSummary & {
  address: string;
  contactNumber: string;
  purpose: string;
  fee: number;
  requirements: string[];
  history: TrackedHistoryEntry[];
};
