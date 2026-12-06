import type { MessageKey } from "@/i18n/messages";
import type { DocumentType } from "@/types/request";

// Pansamantala: nandito pa ang lumang `description` at `requirements`
// hanggang ma-convert ang request form. Ang mga susi (`...Key`) ang ginagamit sa salin.
export type DocumentOption = DocumentType & {
  descriptionKey: MessageKey;
  requirementsKey: MessageKey;
};

export const DOCUMENT_TYPES: DocumentOption[] = [
  {
    id: "clearance",
    name: "Barangay Clearance",
    description: "Para sa trabaho, pag-aaral, o iba pang opisyal na gamit.",
    fee: 50,
    requirements: ["Valid ID", "Patunay ng address"],
    descriptionKey: "doc.clearance.description",
    requirementsKey: "doc.clearance.requirements",
  },
  {
    id: "residency",
    name: "Certificate of Residency",
    description: "Patunay na nakatira ka sa barangay.",
    fee: 30,
    requirements: ["Valid ID"],
    descriptionKey: "doc.residency.description",
    requirementsKey: "doc.residency.requirements",
  },
  {
    id: "indigency",
    name: "Certificate of Indigency",
    description: "Para sa tulong pinansyal, medikal, o scholarship.",
    fee: 0,
    requirements: ["Valid ID"],
    descriptionKey: "doc.indigency.description",
    requirementsKey: "doc.indigency.requirements",
  },
  {
    id: "business",
    name: "Barangay Business Clearance",
    description: "Para sa pagbubukas o pag-renew ng negosyo.",
    fee: 200,
    requirements: ["Valid ID", "DTI registration", "Larawan ng negosyo"],
    descriptionKey: "doc.business.description",
    requirementsKey: "doc.business.requirements",
  },
];
