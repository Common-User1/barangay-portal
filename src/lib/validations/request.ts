import { z } from "zod";

// Ang mga mensahe ay mga susi ng salin; isinasalin ito ng FieldError ayon sa napiling wika.
// Ang mga limitasyon ng haba ay dapat tugma sa submit_request sa database.
export const requestSchema = z.object({
  documentTypeId: z.string().min(1, "validation.document"),
  fullName: z
    .string()
    .min(2, "validation.fullName")
    .max(100, "validation.tooLong"),
  address: z
    .string()
    .min(5, "validation.address")
    .max(200, "validation.tooLong"),
  contactNumber: z.string().regex(/^09\d{9}$/, "validation.mobile"),
  purpose: z
    .string()
    .min(5, "validation.purpose")
    .max(300, "validation.tooLong"),
  // Kailangang lagyan ng tsek ang consent bago makapag-submit
  consent: z.boolean().refine((value) => value === true, {
    message: "validation.consent",
  }),
  // Honeypot: dapat laging blangko para sa totoong tao
  website: z.string().optional(),
});

export type RequestFormValues = z.infer<typeof requestSchema>;

// Anong mga field ang titingnan sa bawat hakbang bago pumunta sa susunod
export const STEP_FIELDS: (keyof RequestFormValues)[][] = [
  ["documentTypeId"],
  ["fullName", "address", "contactNumber", "purpose"],
];
