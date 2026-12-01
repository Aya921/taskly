import { z } from "zod";
import { passwordRules } from "./password_rule_type";

export const loginSchema = z.object({
  email: z.email({ message: "Invalid email address" }),

  password: z.string().refine((value) => {
    return passwordRules.every((rule) => rule.validate(value));
  }),
});

export type TLoginSchema = z.infer<typeof loginSchema>;
