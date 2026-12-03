-- Keep product-to-category assignment referentially valid without removing rows.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint constraint_row
    WHERE constraint_row.contype = 'f'
      AND constraint_row.conrelid = 'public.products'::regclass
      AND constraint_row.confrelid = 'public.categories'::regclass
      AND constraint_row.conkey = ARRAY[
        (
          SELECT attribute_row.attnum
          FROM pg_attribute attribute_row
          WHERE attribute_row.attrelid = 'public.products'::regclass
            AND attribute_row.attname = 'category_id'
            AND NOT attribute_row.attisdropped
        )
      ]::smallint[]
  ) THEN
    ALTER TABLE public.products
      ADD CONSTRAINT products_category_id_fkey
      FOREIGN KEY (category_id)
      REFERENCES public.categories (id)
      ON DELETE RESTRICT
      NOT VALID;
  END IF;
END
$$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint constraint_row
    WHERE constraint_row.contype = 'c'
      AND constraint_row.conrelid = 'public.products'::regclass
      AND constraint_row.conname = 'products_category_id_not_null'
  ) THEN
    ALTER TABLE public.products
      ADD CONSTRAINT products_category_id_not_null
      CHECK (category_id IS NOT NULL)
      NOT VALID;
  END IF;
END
$$;

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON TABLE public.categories, public.products TO anon, authenticated;

DO $$
BEGIN
  CREATE POLICY ihv_public_categories_read
    ON public.categories
    FOR SELECT
    TO anon, authenticated
    USING (true);
EXCEPTION
  WHEN duplicate_object THEN NULL;
END
$$;

DO $$
BEGIN
  CREATE POLICY ihv_public_products_read
    ON public.products
    FOR SELECT
    TO anon, authenticated
    USING (true);
EXCEPTION
  WHEN duplicate_object THEN NULL;
END
$$;

DO $$
BEGIN
  CREATE POLICY ihv_published_products_only
    ON public.products
    AS RESTRICTIVE
    FOR SELECT
    TO anon, authenticated
    USING (is_published = true);
EXCEPTION
  WHEN duplicate_object THEN NULL;
END
$$;
