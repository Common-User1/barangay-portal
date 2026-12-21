// Ang limitadong impormasyon ng bayad at pickup na pwedeng makita ng residente
// (walang halagang binayaran, numero ng resibo, o pangalan ng staff).
export type PickupSummary = {
  fee: number;
  paymentStatus: "unpaid" | "paid" | "waived";
  pickupDate: string | null;
  pickupNote: string | null;
  releasedAt: string | null;
};
