export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
}

export interface CreateOrderItemInput {
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
}

export interface UpdateOrderItemInput {
  quantity?: number;
  unit_price?: number;
}
