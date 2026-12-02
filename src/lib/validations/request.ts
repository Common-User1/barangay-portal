import { z } from "zod";

export const requestSchema = z.object({
  documentTypeId: z
    .string()
    .min(1, "Pumili ng dokumentong gusto mong i-request."),
  fullName: z.string().min(2, "Pakilagay ang buong pangalan mo."),
  address: z
    .string()
    .min(5, "Kulang ang address mo. Pakilagay ang street at purok."),
  contactNumber: z
    .string()
    .regex(
      /^09\d{9}$/,
      "Ilagay ang 11-digit na mobile number, halimbawa 09171234567."
    ),
  purpose: z.string().min(5, "Pakilagay kung para saan ang dokumento."),
});

export type RequestFormValues = z.infer<typeof requestSchema>;

// Anong mga field ang titingnan sa bawat hakbang bago pumunta sa susunod
export const STEP_FIELDS: (keyof RequestFormValues)[][] = [
  ["documentTypeId"],
  ["fullName", "address", "contactNumber", "purpose"],
];