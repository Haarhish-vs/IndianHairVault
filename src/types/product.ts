export interface Product {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  image_public_id?: string | null;
  is_published?: boolean;
  created_at?: string;
}
