export interface Category {
  id: number;
  name: string;
  slug: string;
  created_at?: string;
}

export interface CreateCategoryInput {
  name: string;
  slug: string;
}

export interface UpdateCategoryInput {
  name?: string;
  slug?: string;
}
