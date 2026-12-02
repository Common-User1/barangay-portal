import type { RequestStatus } from "@/constants/status";

export type DocumentType = {
  id: string;
  name: string;
  description: string;
  fee: number;
  requirements: string[];
};

export type BarangayRequest = {
  id: string;
  userId: string;
  documentTypeId: string;
  purpose: string;
  status: RequestStatus;
  createdAt: string;
};

export type RequestHistoryEntry = {
  id: string;
  requestId: string;
  status: RequestStatus;
  comment?: string;
  createdAt: string;
};

export type TrackedHistoryEntry = {
  status: RequestStatus;
  comment: string | null;
  createdAt: string;
};

export type TrackedRequest = {
  referenceNo: string;
  status: RequestStatus;
  createdAt: string;
  documentName: string;
  history: TrackedHistoryEntry[];
};