import { createClient } from "@/lib/supabase/client";
import type { CertificateData, VerifyResult } from "@/types/certificate";

type RequestRow = {
  id: string;
  reference_no: string;
  full_name: string;
  address: string;
  purpose: string;
  document_type_id: string;
  certificate_code: string | null;
  issued_at: string | null;
  revoked_at: string | null;
  document_types: { name: string } | null;
};

type SettingsRow = {
  barangay_name: string;
  municipality: string;
  province: string;
  captain_name: string;
  secretary_name: string;
};

// Para sa staff: lahat ng kailangan para i-print ang sertipiko
export async function getCertificateData(
  requestId: string
): Promise<CertificateData | null> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("requests")
    .select(
      "id, reference_no, full_name, address, purpose, document_type_id, certificate_code, issued_at, revoked_at, document_types(name)"
    )
    .eq("id", requestId)
    .maybeSingle();

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("certview.error");
  }
  if (!data) return null;

  const row = data as unknown as RequestRow;

  const { data: settings, error: settingsError } = await supabase
    .from("barangay_settings")
    .select("barangay_name, municipality, province, captain_name, secretary_name")
    .eq("id", 1)
    .maybeSingle();

  if (settingsError || !settings) {
    console.error("Supabase error:", settingsError?.message);
    throw new Error("certview.error");
  }

  const s = settings as SettingsRow;

  return {
    requestId: row.id,
    referenceNo: row.reference_no,
    fullName: row.full_name,
    address: row.address,
    purpose: row.purpose,
    documentTypeId: row.document_type_id,
    documentName: row.document_types?.name ?? "",
    code: row.certificate_code,
    issuedAt: row.issued_at,
    revokedAt: row.revoked_at,
    barangay: {
      name: s.barangay_name,
      municipality: s.municipality,
      province: s.province,
      captain: s.captain_name,
      secretary: s.secretary_name,
    },
  };
}

type VerifyRow = {
  status: "not_found" | "valid" | "revoked";
  reference_no?: string;
  document_name?: string;
  holder?: string;
  issued_at?: string | null;
  revoked_at?: string | null;
  barangay?: string;
  municipality?: string;
  province?: string;
};

// Pampublikong pag-verify gamit ang reference number at code mula sa QR
export async function verifyCertificate(
  referenceNo: string,
  code: string
): Promise<VerifyResult> {
  const supabase = createClient();

  const { data, error } = await supabase.rpc("verify_certificate", {
    p_reference_no: referenceNo,
    p_code: code,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("verify.error");
  }

  const row = data as VerifyRow | null;
  if (!row || row.status === "not_found") return { status: "not_found" };

  return {
    status: row.status,
    referenceNo: row.reference_no ?? referenceNo,
    documentName: row.document_name ?? "",
    holder: row.holder ?? "",
    issuedAt: row.issued_at ?? null,
    revokedAt: row.revoked_at ?? null,
    barangay: row.barangay ?? "",
    municipality: row.municipality ?? "",
    province: row.province ?? "",
  };
}
