import type { MessageKey } from "@/i18n/messages";

export const REQUEST_STATUS = {
  SUBMITTED: "submitted",
  UNDER_REVIEW: "under_review",
  APPROVED: "approved",
  READY_FOR_PICKUP: "ready_for_pickup",
  REJECTED: "rejected",
} as const;

export type RequestStatus =
  (typeof REQUEST_STATUS)[keyof typeof REQUEST_STATUS];

// Mga susi ng salin ng bawat status (ang teksto ay nasa src/i18n/messages)
export const STATUS_LABEL_KEYS: Record<RequestStatus, MessageKey> = {
  submitted: "status.submitted",
  under_review: "status.under_review",
  approved: "status.approved",
  ready_for_pickup: "status.ready_for_pickup",
  rejected: "status.rejected",
};

export const STATUS_DESCRIPTION_KEYS: Record<RequestStatus, MessageKey> = {
  submitted: "statusDesc.submitted",
  under_review: "statusDesc.under_review",
  approved: "statusDesc.approved",
  ready_for_pickup: "statusDesc.ready_for_pickup",
  rejected: "statusDesc.rejected",
};

// Isang lugar lang para sa kulay ng bawat status (may bersyon para sa dark mode)
export const STATUS_CONFIG: Record<RequestStatus, { className: string }> = {
  submitted: {
    className:
      "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-800",
  },
  under_review: {
    className:
      "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800",
  },
  approved: {
    className:
      "bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-800",
  },
  ready_for_pickup: {
    className:
      "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800",
  },
  rejected: {
    className:
      "bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-200 dark:border-red-800",
  },
};

// Pagkakasunod-sunod ng timeline (walang rejected, dahil hiwalay na landas iyon)
export const STATUS_FLOW: RequestStatus[] = [
  REQUEST_STATUS.SUBMITTED,
  REQUEST_STATUS.UNDER_REVIEW,
  REQUEST_STATUS.APPROVED,
  REQUEST_STATUS.READY_FOR_PICKUP,
];
