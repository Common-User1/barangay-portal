import { createClient } from "@/lib/supabase/client";
import type { RequestFormValues } from "@/lib/validations/request";

function generateReferenceNo() {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BRG-${Date.now().toString().slice(-6)}-${random}`;
}

export async function createRequest(values: RequestFormValues) {
  const supabase = createClient();
  const referenceNo = generateReferenceNo();

  const { error } = await supabase.from("requests").insert({
    reference_no: referenceNo,
    document_type_id: values.documentTypeId,
    full_name: values.fullName,
    address: values.address,
    contact_number: values.contactNumber,
    purpose: values.purpose,
  });

      if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("Hindi naisumite ang request. Subukan ulit mamaya.");
  }

  return { referenceNo };
}