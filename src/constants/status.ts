export const REQUEST_STATUS = {
  SUBMITTED: "submitted",
  UNDER_REVIEW: "under_review",
  APPROVED: "approved",
  READY_FOR_PICKUP: "ready_for_pickup",
  REJECTED: "rejected",
} as const;

export type RequestStatus =
  (typeof REQUEST_STATUS)[keyof typeof REQUEST_STATUS];

type StatusConfig = {
  label: string;
  description: string;
  className: string;
};

// Isang lugar lang para sa lahat ng status label at kulay
export const STATUS_CONFIG: Record<RequestStatus, StatusConfig> = {
  submitted: {
    label: "Naisumite",
    description: "Natanggap na ang iyong request.",
    className: "bg-blue-100 text-blue-800 border-blue-200",
  },
  under_review: {
    label: "Sinusuri",
    description: "Sinusuri ng barangay staff ang iyong request.",
    className: "bg-amber-100 text-amber-800 border-amber-200",
  },
  approved: {
    label: "Aprubado",
    description: "Naaprubahan ang iyong request.",
    className: "bg-green-100 text-green-800 border-green-200",
  },
  ready_for_pickup: {
    label: "Handa na",
    description: "Pwede mo nang kunin ang dokumento sa barangay hall.",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  rejected: {
    label: "Hindi naaprubahan",
    description: "Hindi naaprubahan ang request. Tingnan ang komento.",
    className: "bg-red-100 text-red-800 border-red-200",
  },
};

// Pagkakasunod-sunod ng timeline (walang rejected, hiwalay na landas iyon)
export const STATUS_FLOW: RequestStatus[] = [
  REQUEST_STATUS.SUBMITTED,
  REQUEST_STATUS.UNDER_REVIEW,
  REQUEST_STATUS.APPROVED,
  REQUEST_STATUS.READY_FOR_PICKUP,
];