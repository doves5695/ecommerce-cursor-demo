/**
 * 购物车 Store - Zustand + persist 持久化
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../api/product'

export interface CartItem {
  product: Product
  quantity: number
}

interface CartState {
  cartItems: CartItem[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: number) => void
  clearCart: () => void
  getTotalPrice: () => number
  getTotalCount: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cartItems: [],

      addToCart: (product, quantity = 1) => {
        set((state) => {
          const existing = state.cartItems.find(
            (item) => item.product.id === product.id
          )
          if (existing) {
            return {
              cartItems: state.cartItems.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            }
          }
          return {
            cartItems: [...state.cartItems, { product, quantity }],
          }
        })
      },

      removeFromCart: (productId) => {
        set((state) => ({
          cartItems: state.cartItems.filter(
            (item) => item.product.id !== productId
          ),
        }))
      },

      clearCart: () => set({ cartItems: [] }),

      getTotalPrice: () => {
        return get().cartItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        )
      },

      getTotalCount: () => {
        return get().cartItems.reduce((sum, item) => sum + item.quantity, 0)
      },
    }),
    { name: 'cart-storage' }
  )
)
