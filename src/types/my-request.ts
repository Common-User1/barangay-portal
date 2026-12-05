import type { RequestStatus } from "@/constants/status";

export type MyRequestSummary = {
  referenceNo: string;
  documentName: string;
  status: RequestStatus;
  createdAt: string;
};
