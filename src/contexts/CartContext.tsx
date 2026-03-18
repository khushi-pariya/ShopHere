import React, { createContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { readJson, storageKeys, writeJson } from '../lib/storage'
import type { CartItem, Product } from '../types'

type CartContextValue = {
  items: CartItem[]
  addToCart: (product: Product) => void
  increase: (id: number) => void
  decrease: (id: number) => void
  remove: (id: number) => void
  clear: () => void
  totalItems: number
  totalPrice: number
}

export const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readJson<CartItem[]>(storageKeys.cart) ?? [])

  useEffect(() => {
    writeJson(storageKeys.cart, items)
  }, [items])

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
    const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

    return {
      items,
      totalItems,
      totalPrice,
      addToCart: (product) => {
        setItems((prev) => {
          const existing = prev.find((p) => p.id === product.id)
          if (existing) {
            toast.info('Already in cart. Increased quantity.')
            return prev.map((p) => (p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p))
          }
          toast.success('Added to cart.')
          return [
            ...prev,
            {
              id: product.id,
              title: product.title,
              price: product.price,
              image: product.image,
              quantity: 1,
            },
          ]
        })
      },
      increase: (id) =>
        setItems((prev) => prev.map((p) => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p))),
      decrease: (id) =>
        setItems((prev) => prev.map((p) => (p.id === id ? { ...p, quantity: Math.max(1, p.quantity - 1) } : p))),
      remove: (id) =>
        setItems((prev) => {
          const next = prev.filter((p) => p.id !== id)
          toast.info('Removed from cart.')
          return next
        }),
      clear: () => setItems([]),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

