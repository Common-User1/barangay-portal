import { createClient } from "@/lib/supabase/client";
import type { PickupSummary } from "@/types/pickup";

type Row = {
  fee: number | string;
  payment_status: "unpaid" | "paid" | "waived";
  pickup_date: string | null;
  pickup_note: string | null;
  released_at: string | null;
};

// Bayad at pickup ng isang request, gamit ang reference number
export async function getPickupInfo(
  referenceNo: string
): Promise<PickupSummary | null> {
  const supabase = createClient();

  const { data, error } = await supabase.rpc("get_pickup_info", {
    p_reference_no: referenceNo,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("error.statusFetch");
  }

  if (!data) return null;

  const row = data as Row;

  return {
    fee: Number(row.fee),
    paymentStatus: row.payment_status,
    pickupDate: row.pickup_date,
    pickupNote: row.pickup_note,
    releasedAt: row.released_at,
  };
}
