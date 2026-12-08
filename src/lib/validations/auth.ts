import { z } from "zod";

// Ang mga mensahe ay mga susi ng salin; isinasalin ito ng FieldError ayon sa napiling wika
const emailField = z
  .string()
  .min(1, "validation.email.required")
  .email("validation.email.invalid");

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "validation.password.required"),
});

export const registerSchema = z
  .object({
    fullName: z.string().min(2, "validation.fullName"),
    email: emailField,
    password: z.string().min(8, "validation.password.min"),
    confirmPassword: z.string().min(1, "validation.confirm.required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "validation.confirm.match",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
