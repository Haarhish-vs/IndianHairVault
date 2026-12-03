import { z } from "zod";

export const categorySchema = z.object({
  hair_group: z.enum(["single_drawn", "double_drawn"], {
    message: "Please select a valid hair group.",
  }),
  name: z
    .string()
    .trim()
    .min(2, "Category name must be at least 2 characters.")
    .max(80, "Category name must be 80 characters or fewer."),
  description: z
    .string()
    .trim()
    .max(400, "Description must be 400 characters or fewer.")
    .optional()
    .default(""),
  image_url: z.string().trim().optional().default(""),
  image_public_id: z.string().trim().optional().default(""),
});

export type CategoryInput = z.infer<typeof categorySchema>;
