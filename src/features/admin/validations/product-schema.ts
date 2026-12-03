import { z } from "zod";

export const productSchema = z.object({
  category_id: z.string().uuid("Please select a valid hair type category."),
  name: z
    .string()
    .trim()
    .min(2, "Sample name must be at least 2 characters.")
    .max(120, "Sample name must be 120 characters or fewer."),
  description: z
    .string()
    .trim()
    .max(600, "Short description must be 600 characters or fewer.")
    .optional()
    .default(""),
  image_url: z
    .string()
    .trim()
    .url("Upload a valid hair sample image.")
    .refine(
      (value) => {
        try {
          return new URL(value).hostname === "res.cloudinary.com";
        } catch {
          return false;
        }
      },
      {
        message: "Hair sample images must be uploaded to Cloudinary.",
      }
    ),
  image_public_id: z
    .string()
    .trim()
    .min(1, "Upload a hair sample image before saving.")
    .startsWith("indian-hair-vault/hair-samples/", {
      message: "Upload the sample image using the image uploader.",
    }),
  is_published: z.boolean().default(true),
});

export type ProductInput = z.infer<typeof productSchema>;
