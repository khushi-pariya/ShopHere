import type { Product } from '../types'

type DummyJsonProduct = {
  id: number
  title: string
  description: string
  price: number
  category: string
  thumbnail: string
  images: string[]
  rating: number
  stock: number
}

type DummyJsonResponse = {
  products: DummyJsonProduct[]
  total: number
  skip: number
  limit: number
}

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch('https://dummyjson.com/products')
  if (!res.ok) throw new Error(`Failed to load products (${res.status})`)

  const json = (await res.json()) as DummyJsonResponse

  return json.products.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    price: p.price,
    category: p.category,
    image: p.thumbnail || p.images[0] || '',
    rating: {
      rate: p.rating,
      count: p.stock,
    },
  }))
}

