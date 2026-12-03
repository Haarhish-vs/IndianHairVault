-- Additive migration: visibility flag, unique constraints, and performance indexes
ALTER TABLE public.products
ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT true;

CREATE UNIQUE INDEX IF NOT EXISTS categories_slug_unique_idx
ON public.categories (slug);

CREATE UNIQUE INDEX IF NOT EXISTS products_slug_unique_idx
ON public.products (slug);

CREATE INDEX IF NOT EXISTS products_category_published_idx
ON public.products (category_id, is_published);
