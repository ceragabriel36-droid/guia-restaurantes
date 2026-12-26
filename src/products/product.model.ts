export interface Product {
  id: number;
  category_id: number;
  restaurant_id: number;
  name: string;
  price: number;
  is_available: boolean;
  created_at?: string;
}

export interface CreateProductInput {
  category_id: number;
  restaurant_id: number;
  name: string;
  price: number;
  is_available?: boolean;
}

export interface UpdateProductInput {
  category_id?: number;
  restaurant_id?: number;
  name?: string;
  price?: number;
  is_available?: boolean;
}

export interface QueryResultLike<T = Record<string, unknown>> {
  rows: T[];
  rowCount?: number | null;
}

export interface SqlExecutor {
  query<T = Record<string, unknown>>(
    sql: string,
    params?: unknown[]
  ): Promise<QueryResultLike<T>>;
}
