import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { Loader } from '../components/Loader'
import { ProductCard } from '../components/ProductCard'
import { fetchProducts } from '../lib/fakestore'
import type { Product } from '../types'

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    fetchProducts()
      .then((data) => {
        if (cancelled) return
        setProducts(data) 
      })
      .catch((e: unknown) => {
        if (cancelled) return
        toast.error(e instanceof Error ? e.message : 'Failed to load products.')
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return products
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    )
  }, [products, query])

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="text-2xl font-black tracking-tight text-slate-900">Products</div>
          <div className="text-sm text-slate-600">Showing {filtered.length} items from dummyjson.com</div>
        </div>

        <div className="w-full sm:w-80">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          />
        </div>
      </div>

      {loading ? (
        <Loader label="Fetching products..." />
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
          <div className="text-lg font-bold text-slate-900">No products found</div>
          <div className="mt-1 text-sm text-slate-600">Try a different search term.</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}

