import { z } from "zod";

export const initializeNewProjectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, { message: "Title must be at least 3 characters" })
    .max(100, { message: "Title must be at most 100 characters" }),
  description: z
    .string()
    .max(500, { message: "Description must be at most 500 characters" })
    .optional(),
});

export type TInitializeNewProjectSchema = z.infer<
  typeof initializeNewProjectSchema
>;
