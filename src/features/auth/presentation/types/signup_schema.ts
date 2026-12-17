import { z } from "zod";
import { passwordRules } from "./password_rule_type";

export const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, { message: "Name must be at least 3 characters long" })
      .max(50, { message: "Name must be at most 50 characters long" })
      .regex(/^[a-zA-Z\s]+$/, {
        message: "Name must contain only letters and spaces",
      }),

    email: z
      .string()
      .trim()
      .min(1, { message: "Email is required" })
      .pipe(z.email({ message: "Invalid email address" })),
    jobTitle: z.string().optional(),
    password: z
      .string()

      .refine((value) => passwordRules.every((rule) => rule.validate(value)), {
        message: "Password does not meet all the requirements",
      }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.confirmPassword === data.password, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type TSignupSchema = z.infer<typeof signupSchema>;
