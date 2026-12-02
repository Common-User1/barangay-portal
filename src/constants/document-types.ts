import type { DocumentType } from "@/types/request";

export const DOCUMENT_TYPES: DocumentType[] = [
  {
    id: "clearance",
    name: "Barangay Clearance",
    description: "Para sa trabaho, pag-aaral, o iba pang opisyal na gamit.",
    fee: 50,
    requirements: ["Valid ID", "Patunay ng address"],
  },
  {
    id: "residency",
    name: "Certificate of Residency",
    description: "Patunay na nakatira ka sa barangay.",
    fee: 30,
    requirements: ["Valid ID"],
  },
  {
    id: "indigency",
    name: "Certificate of Indigency",
    description: "Para sa tulong pinansyal, medikal, o scholarship.",
    fee: 0,
    requirements: ["Valid ID"],
  },
  {
    id: "business",
    name: "Barangay Business Clearance",
    description: "Para sa pagbubukas o pag-renew ng negosyo.",
    fee: 200,
    requirements: ["Valid ID", "DTI registration", "Larawan ng negosyo"],
  },
];