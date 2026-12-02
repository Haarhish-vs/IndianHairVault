export type HairGroup = "single_drawn" | "double_drawn";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  hair_group: HairGroup;
  created_at: string;
}
