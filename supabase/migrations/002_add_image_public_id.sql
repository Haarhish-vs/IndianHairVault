-- Add Cloudinary public ID columns for safe image replacement and deletion
ALTER TABLE public.categories
ADD COLUMN IF NOT EXISTS image_public_id text;

ALTER TABLE public.products
ADD COLUMN IF NOT EXISTS image_public_id text;
