// Datos para sa nakaimprentang sertipiko (para sa staff)
export type CertificateData = {
  requestId: string;
  referenceNo: string;
  fullName: string;
  address: string;
  purpose: string;
  documentTypeId: string;
  documentName: string;
  code: string | null;
  issuedAt: string | null;
  revokedAt: string | null;
  barangay: {
    name: string;
    municipality: string;
    province: string;
    captain: string;
    secretary: string;
  };
};

// Resulta ng pampublikong pag-verify (limitado at may takip ang pangalan)
export type VerifyResult =
  | { status: "not_found" }
  | {
      status: "valid" | "revoked";
      referenceNo: string;
      documentName: string;
      holder: string;
      issuedAt: string | null;
      revokedAt: string | null;
      barangay: string;
      municipality: string;
      province: string;
    };
