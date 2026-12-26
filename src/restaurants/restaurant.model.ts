export interface Restaurant {
  id: number;
  name: string;
  address: string;
  phone: string;
  is_active: boolean;
  created_at?: string;
}

export interface CreateRestaurantInput {
  name: string;
  address: string;
  phone: string;
  is_active?: boolean;
}

export interface UpdateRestaurantInput {
  name?: string;
  address?: string;
  phone?: string;
  is_active?: boolean;
}
