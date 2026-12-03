CREATE INDEX IF NOT EXISTS products_public_category_created_at_idx
ON public.products (category_id, created_at DESC, id DESC)
WHERE is_published = true;

CREATE INDEX IF NOT EXISTS products_category_created_at_idx
ON public.products (category_id, created_at DESC, id DESC);

CREATE INDEX IF NOT EXISTS products_created_at_id_idx
ON public.products (created_at DESC, id DESC);
