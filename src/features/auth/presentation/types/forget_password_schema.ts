import { z } from "zod";

export const forgetPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: "Email is required" })
    .pipe(z.email({ message: "Invalid email address" })),
});

export type TForgetPasswordSchema = z.infer<typeof forgetPasswordSchema>;
