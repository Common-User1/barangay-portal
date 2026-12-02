import { z } from "zod";

const emailField = z
  .string()
  .min(1, "Ilagay ang email mo.")
  .email("Mali ang format ng email. Halimbawa: juan@email.com");

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Ilagay ang password mo."),
});

export const registerSchema = z
  .object({
    fullName: z.string().min(2, "Pakilagay ang buong pangalan mo."),
    email: emailField,
    password: z
      .string()
      .min(8, "Dapat hindi bababa sa 8 karakter ang password."),
    confirmPassword: z.string().min(1, "Ulitin ang password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Hindi magkapareho ang dalawang password.",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;