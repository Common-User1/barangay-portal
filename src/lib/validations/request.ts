import { z } from "zod";

// Ang mga mensahe ay mga susi ng salin; isinasalin ito ng FieldError ayon sa napiling wika
export const requestSchema = z.object({
  documentTypeId: z.string().min(1, "validation.document"),
  fullName: z.string().min(2, "validation.fullName"),
  address: z.string().min(5, "validation.address"),
  contactNumber: z.string().regex(/^09\d{9}$/, "validation.mobile"),
  purpose: z.string().min(5, "validation.purpose"),
});

export type RequestFormValues = z.infer<typeof requestSchema>;

// Anong mga field ang titingnan sa bawat hakbang bago pumunta sa susunod
export const STEP_FIELDS: (keyof RequestFormValues)[][] = [
  ["documentTypeId"],
  ["fullName", "address", "contactNumber", "purpose"],
];
