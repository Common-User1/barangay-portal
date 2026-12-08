import { z } from "zod";

// Ang mga mensahe ay mga susi ng salin; isinasalin ito ng FieldError ayon sa napiling wika
export const announcementSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "validation.ann.title.min")
    .max(100, "validation.ann.title.max"),
  body: z
    .string()
    .trim()
    .min(5, "validation.ann.body.min")
    .max(500, "validation.ann.body.max"),
  isPublished: z.boolean(),
});

export type AnnouncementFormValues = z.infer<typeof announcementSchema>;
