import { z } from "zod";

export const announcementSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Pakilagay ang pamagat (hindi bababa sa 3 titik).")
    .max(100, "Hanggang 100 titik lang ang pamagat."),
  body: z
    .string()
    .trim()
    .min(5, "Pakilagay ang nilalaman ng abiso.")
    .max(500, "Hanggang 500 titik lang ang abiso."),
  isPublished: z.boolean(),
});

export type AnnouncementFormValues = z.infer<typeof announcementSchema>;
