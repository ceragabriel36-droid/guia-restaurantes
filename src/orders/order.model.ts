export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'delivered'
  | 'cancelled';

export interface Order {
  id: number;
  customer_name: string;
  status: OrderStatus;
  total_amount: number;
  created_at?: string;
}

export interface CreateOrderInput {
  customer_name: string;
  status?: OrderStatus;
  total_amount?: number;
}

export interface UpdateOrderInput {
  customer_name?: string;
  status?: OrderStatus;
  total_amount?: number;
}
