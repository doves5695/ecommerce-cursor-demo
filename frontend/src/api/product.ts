/**
 * 商品 API - 严格的 TypeScript 类型定义
 */
import { apiClient } from './client'

export interface Product {
  id: number
  name: string
  price: number
  stock: number
  image_url: string
}

export interface ProductsResponse {
  products: Product[]
}

export const productApi = {
  getProducts: () =>
    apiClient.get<ProductsResponse>('/products').then((res) => res.data),
}
