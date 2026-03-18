import type { Product } from '../types'
import { useCart } from '../hooks/useCart'

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()

  return (
    <div className="group flex h-full flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-slate-300">
      <div className="p-4">
        <div className="aspect-square overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-100">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain p-4 transition duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-4 pb-4">
        <div className="flex-1">
          <div title={product.title} className="truncate text-sm font-semibold text-slate-900">
            {product.title}
          </div>
          <div className="mt-2 text-lg font-extrabold text-slate-900">${product.price}</div>
        </div>

        <button
          onClick={() => addToCart(product)}
          className="rounded-xl bg-gradient-to-r from-[#0ea5e9] via-[#6366f1] to-[#a855f7] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-[#38bdf8] hover:via-[#818cf8] hover:to-[#c084fc] active:scale-[0.99]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

