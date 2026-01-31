import { Link } from 'react-router-dom'
import { useCartStore } from '../store/useCartStore'
import { orderApi } from '../api/order'
import toast from 'react-hot-toast'
import { useState } from 'react'

export default function Cart() {
  const { cartItems, removeFromCart, clearCart, getTotalPrice } = useCartStore()
  const [submitting, setSubmitting] = useState(false)

  const totalPrice = getTotalPrice()

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      toast.error('购物车为空')
      return
    }
    setSubmitting(true)
    try {
      await orderApi.createOrder({
        items: cartItems.map((item) => ({
          product_id: item.product.id,
          product_name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
        })),
        total_price: totalPrice,
      })
      clearCart()
      toast.success('订单提交成功！')
    } catch {
      // 错误已在 axios 拦截器中处理
    } finally {
      setSubmitting(false)
    }
  }

  if (cartItems.length === 0 && !submitting) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">购物车是空的</p>
        <Link
          to="/"
          className="mt-4 inline-block text-indigo-600 hover:text-indigo-700"
        >
          去逛逛 →
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">购物车</h1>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {cartItems.map((item) => (
            <li
              key={item.product.id}
              className="flex items-center justify-between p-4 hover:bg-gray-50"
            >
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                <p className="text-sm text-gray-500">
                  ¥{item.product.price.toFixed(2)} × {item.quantity}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-semibold text-indigo-600">
                  ¥{(item.product.price * item.quantity).toFixed(2)}
                </span>
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  移除
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="bg-gray-50 px-4 py-3 flex justify-between items-center">
          <span className="text-lg font-bold">合计: ¥{totalPrice.toFixed(2)}</span>
          <div className="flex gap-2">
            <button
              onClick={clearCart}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              清空
            </button>
            <button
              onClick={handleCheckout}
              disabled={submitting}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
            >
              {submitting ? '提交中...' : '提交订单'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
