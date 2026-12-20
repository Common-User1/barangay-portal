// Mga salin para sa pagsusuri ng mga file ng staff at sa paghingi ng kulang na impormasyon (WP-3c).

export const reviewEn = {
  "docs.title": "Documents",
  "docs.none": "No file uploaded",
  "docs.open": "Open file",
  "docs.accept": "Accept",
  "docs.reject": "Not accepted",
  "docs.status.pending": "Pending review",
  "docs.status.accepted": "Accepted",
  "docs.status.rejected": "Not accepted",
  "docs.note.label": "Note (required when not accepting)",
  "docs.note.placeholder": "Example: The photo is blurry.",
  "docs.note.required": "Add a note explaining why the file is not accepted.",
  "docs.save": "Save decision",
  "docs.uploadedOn": "Uploaded {date}",
  "docs.reviewedBy": "{decision} by {name} on {date}",
  "docs.openError": "Could not open the file. Please try again.",
  "docs.readOnly": "Files can no longer be reviewed at this stage.",

  "review.needsInfo.title": "Items to request from the resident",
  "review.needsInfo.hint":
    "Choose what the resident must upload. They will see this list.",
  "review.needsInfo.selectItems": "Select at least one item to request.",

  "activity.residentUpload": "Resident uploaded the requested files",
  "error.documentsNotAccepted":
    "All required files must be accepted before approving.",
  "error.documentReview":
    "The decision could not be saved. Please try again.",
} as const;

export const reviewFil: Record<keyof typeof reviewEn, string> = {
  "docs.title": "Mga dokumento",
  "docs.none": "Walang na-upload na file",
  "docs.open": "Buksan ang file",
  "docs.accept": "Tanggapin",
  "docs.reject": "Hindi tinanggap",
  "docs.status.pending": "Naghihintay ng pagsusuri",
  "docs.status.accepted": "Tinanggap",
  "docs.status.rejected": "Hindi tinanggap",
  "docs.note.label": "Tala (kailangan kapag hindi tinatanggap)",
  "docs.note.placeholder": "Halimbawa: Malabo ang larawan.",
  "docs.note.required":
    "Maglagay ng tala kung bakit hindi tinanggap ang file.",
  "docs.save": "I-save ang desisyon",
  "docs.uploadedOn": "Na-upload noong {date}",
  "docs.reviewedBy": "{decision} ni {name} noong {date}",
  "docs.openError": "Hindi mabuksan ang file. Subukan ulit.",
  "docs.readOnly": "Hindi na maaaring suriin ang mga file sa yugtong ito.",

  "review.needsInfo.title": "Mga hihilingin sa residente",
  "review.needsInfo.hint":
    "Piliin kung ano ang kailangang i-upload ng residente. Makikita nila ang listahang ito.",
  "review.needsInfo.selectItems": "Pumili ng kahit isang hihilingin.",

  "activity.residentUpload": "Nag-upload ang residente ng mga hiniling na file",
  "error.documentsNotAccepted":
    "Dapat tanggapin muna ang lahat ng kailangang file bago mag-apruba.",
  "error.documentReview": "Hindi na-save ang desisyon. Subukan ulit.",
};
