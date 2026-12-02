import { REQUEST_STATUS, type RequestStatus } from "@/constants/status";

export type StatusAction = {
  to: RequestStatus;
  label: string;
  variant: "default" | "outline" | "destructive";
  requiresComment: boolean;
};

const reject: StatusAction = {
  to: REQUEST_STATUS.REJECTED,
  label: "Hindi aprubahan",
  variant: "destructive",
  requiresComment: true,
};

// Ang susunod na pwedeng gawin ng staff ayon sa kasalukuyang status
export const STATUS_ACTIONS: Record<RequestStatus, StatusAction[]> = {
  submitted: [
    {
      to: REQUEST_STATUS.UNDER_REVIEW,
      label: "Simulan ang pagsusuri",
      variant: "default",
      requiresComment: false,
    },
    reject,
  ],
  under_review: [
    {
      to: REQUEST_STATUS.APPROVED,
      label: "Aprubahan",
      variant: "default",
      requiresComment: false,
    },
    reject,
  ],
  approved: [
    {
      to: REQUEST_STATUS.READY_FOR_PICKUP,
      label: "Handa na para kunin",
      variant: "default",
      requiresComment: false,
    },
  ],
  ready_for_pickup: [],
  rejected: [],
};
