import { REQUEST_STATUS, type RequestStatus } from "@/constants/status";
import type { MessageKey } from "@/i18n/messages";

export type StatusAction = {
  to: RequestStatus;
  labelKey: MessageKey;
  variant: "default" | "outline" | "destructive";
  requiresComment: boolean;
};

const askForInfo: StatusAction = {
  to: REQUEST_STATUS.NEEDS_INFO,
  labelKey: "action.needs_info",
  variant: "outline",
  requiresComment: true,
};

const reject: StatusAction = {
  to: REQUEST_STATUS.REJECTED,
  labelKey: "action.rejected",
  variant: "destructive",
  requiresComment: true,
};

// Ang susunod na pwedeng gawin ng staff ayon sa kasalukuyang status.
// Dapat tugma ito sa mga patakaran ng transition_request sa database (migration 008).
export const STATUS_ACTIONS: Record<RequestStatus, StatusAction[]> = {
  submitted: [
    {
      to: REQUEST_STATUS.UNDER_REVIEW,
      labelKey: "action.under_review",
      variant: "default",
      requiresComment: false,
    },
    askForInfo,
    reject,
  ],
  under_review: [
    {
      to: REQUEST_STATUS.APPROVED,
      labelKey: "action.approved",
      variant: "default",
      requiresComment: false,
    },
    askForInfo,
    reject,
  ],
  needs_info: [
    {
      to: REQUEST_STATUS.UNDER_REVIEW,
      labelKey: "action.resume_review",
      variant: "default",
      requiresComment: false,
    },
    reject,
  ],
  approved: [
    {
      to: REQUEST_STATUS.READY_FOR_PICKUP,
      labelKey: "action.ready_for_pickup",
      variant: "default",
      requiresComment: false,
    },
    reject,
  ],
  ready_for_pickup: [
    {
      to: REQUEST_STATUS.RELEASED,
      labelKey: "action.released",
      variant: "default",
      requiresComment: false,
    },
  ],
  released: [],
  rejected: [],
};
