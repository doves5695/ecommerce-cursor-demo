/**
 * 商品状态 Store - Zustand
 */
import { create } from 'zustand'
import type { Product } from '../api/product'
import { productApi } from '../api/product'

interface ProductState {
  products: Product[]
  loading: boolean
  error: string | null
  fetchProducts: () => Promise<void>
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    set({ loading: true, error: null })
    try {
      const data = await productApi.getProducts()
      set({ products: data.products, loading: false })
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : '获取商品失败',
        loading: false,
      })
    }
  },
}))
