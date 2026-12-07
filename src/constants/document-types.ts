import type { MessageKey } from "@/i18n/messages";

// Ang paglalarawan at mga kailangang dokumento ay nasa mga salin (src/i18n/messages)
export type DocumentOption = {
  id: string;
  name: string;
  fee: number;
  descriptionKey: MessageKey;
  requirementsKey: MessageKey;
};

export const DOCUMENT_TYPES: DocumentOption[] = [
  {
    id: "clearance",
    name: "Barangay Clearance",
    fee: 50,
    descriptionKey: "doc.clearance.description",
    requirementsKey: "doc.clearance.requirements",
  },
  {
    id: "residency",
    name: "Certificate of Residency",
    fee: 30,
    descriptionKey: "doc.residency.description",
    requirementsKey: "doc.residency.requirements",
  },
  {
    id: "indigency",
    name: "Certificate of Indigency",
    fee: 0,
    descriptionKey: "doc.indigency.description",
    requirementsKey: "doc.indigency.requirements",
  },
  {
    id: "business",
    name: "Barangay Business Clearance",
    fee: 200,
    descriptionKey: "doc.business.description",
    requirementsKey: "doc.business.requirements",
  },
];
