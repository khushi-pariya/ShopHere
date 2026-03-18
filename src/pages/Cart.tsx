import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCart } from '../hooks/useCart'

export function CartPage() {
  const { items, increase, decrease, remove, totalPrice, clear } = useCart()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-200">
        <div className="text-2xl font-black tracking-tight text-slate-900">Your cart is empty</div>
        <div className="mt-2 text-slate-600">Add some products to checkout.</div>
        <button
          onClick={() => navigate('/products')}
          className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
        >
          Browse Products
        </button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <div className="text-2xl font-black tracking-tight text-slate-900">Cart</div>

        {items.map((item) => {
          const subtotal = item.price * item.quantity
          return (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                <div className="h-24 w-24 overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain p-3"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <div title={item.title} className="truncate font-semibold text-slate-900">
                    {item.title}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">${item.price}</div>
                </div>
              </div>

              <div className="flex flex-1 flex-wrap items-center justify-between gap-3 sm:justify-end">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decrease(item.id)}
                    className="h-9 w-9 rounded-xl border border-slate-200 bg-white text-slate-900 transition hover:bg-slate-50"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <div className="w-10 text-center text-sm font-semibold text-slate-900">
                    {item.quantity}
                  </div>
                  <button
                    onClick={() => increase(item.id)}
                    className="h-9 w-9 rounded-xl border border-slate-200 bg-white text-slate-900 transition hover:bg-slate-50"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <div className="text-right">
                  <div className="text-sm text-slate-500">Subtotal</div>
                  <div className="text-lg font-extrabold text-slate-900">${subtotal.toFixed(2)}</div>
                </div>

                <button
                  onClick={() => remove(item.id)}
                  className="rounded-xl bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
                >
                  Remove
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="text-lg font-extrabold text-slate-900">Summary</div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-slate-600">Total</span>
          <span className="text-base font-extrabold text-slate-900">${totalPrice.toFixed(2)}</span>
        </div>

        <button
          onClick={() => {
            clear()
            toast.success('check out succeess fully')
            navigate('/products')
          }}
          className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
        >
          Checkout
        </button>

        <button
          onClick={() => {
            clear()
            toast.info('Cart cleared.')
          }}
          className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
        >
          Clear cart
        </button>
      </aside>
    </div>
  )
}

