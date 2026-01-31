/**
 * 订单 API
 */
import { apiClient } from './client'

export interface OrderItemPayload {
  product_id: number
  product_name: string
  price: number
  quantity: number
}

export interface CreateOrderPayload {
  items: OrderItemPayload[]
  total_price: number
}

export interface CreateOrderResponse {
  id: number
  message: string
}

export const orderApi = {
  createOrder: (payload: CreateOrderPayload) =>
    apiClient.post<CreateOrderResponse>('/orders', payload).then((res) => res.data),
}
