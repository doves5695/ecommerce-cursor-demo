import { useEffect, useMemo, useState } from 'react'
import { useProductStore } from '../store/useProductStore'
import ProductCard from '../components/ProductCard'

export default function ProductList() {
  const { products, loading, error, fetchProducts } = useProductStore()
  const [searchInput, setSearchInput] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const filteredProducts = useMemo(() => {
    if (!searchInput.trim()) return products
    const keyword = searchInput.trim().toLowerCase()
    return products.filter((p) => p.name.toLowerCase().includes(keyword))
  }, [products, searchInput])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-500">
        <p>{error}</p>
        <button
          onClick={() => fetchProducts()}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          重试
        </button>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">商品列表</h1>
      <div className="mb-6">
        <input
          type="search"
          placeholder="搜索商品名称..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          {searchInput.trim() ? '未找到匹配的商品' : '暂无商品'}
        </div>
      )}
    </div>
  )
}
