import type { MessageKey } from "@/i18n/messages";

// Mga susi ng salin ng bawat requirement. Dapat tugma ang mga susi sa document_requirements sa database.
const LABEL_KEYS: Record<string, MessageKey> = {
  valid_id: "req.valid_id",
  proof_of_address: "req.proof_of_address",
  dti_registration: "req.dti_registration",
  business_photo: "req.business_photo",
  original_id: "req.original_id",
};

// Kung may bagong requirement sa database na wala pa sa listahan, ang mismong susi ang ipapakita
export function requirementLabelKey(key: string): MessageKey | null {
  return LABEL_KEYS[key] ?? null;
}

// Ang pangalan ng requirement sa napiling wika
export function requirementLabel(
  key: string,
  t: (key: MessageKey) => string
): string {
  const labelKey = requirementLabelKey(key);
  return labelKey ? t(labelKey) : key;
}
