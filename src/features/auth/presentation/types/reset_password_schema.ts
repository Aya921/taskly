import { z } from "zod";
import { passwordRules } from "./password_rule_type";

export const resetPasswordSchema = z
  .object({
    password: z.string().refine(
      (value) => passwordRules.every((rule) => rule.validate(value)),
      {
        message: "Password does not meet all the requirements",
      },
    ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.confirmPassword === data.password, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type TResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
