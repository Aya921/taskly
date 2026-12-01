import { z } from "zod";
import { passwordRules } from "./password_rule_type";

export const signupSchema = z
  .object({
    name: z
      .string()
      .min(3, { message: "Name must be at least 3 characters long" })
      .max(50, { message: "Name must be at most 50 characters long" }),

    email: z.email({ message: "Invalid email address" }),
    jobTitle: z.string().optional(),
    password: z.string().refine((value) => {
      return passwordRules.every((rule) => rule.validate(value));
    }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.confirmPassword === data.password, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type TSignupSchema = z.infer<typeof signupSchema>;
