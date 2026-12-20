import { createClient } from "@/lib/supabase/client";
import type {
  DocumentRequirement,
  RequirementMode,
} from "@/types/uploads";

type Row = {
  document_type_id: string;
  requirement_key: string;
  mode: RequirementMode;
  is_required: boolean;
  sort_order: number;
};

// Mga requirement ng bawat uri ng dokumento, galing sa database (iisang pinagmumulan)
export async function listDocumentRequirements(): Promise<
  Record<string, DocumentRequirement[]>
> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("document_requirements")
    .select("document_type_id, requirement_key, mode, is_required, sort_order")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("error.requirementsLoad");
  }

  const result: Record<string, DocumentRequirement[]> = {};

  for (const row of (data ?? []) as Row[]) {
    (result[row.document_type_id] ??= []).push({
      key: row.requirement_key,
      mode: row.mode,
      isRequired: row.is_required,
      sortOrder: row.sort_order,
    });
  }

  return result;
}
