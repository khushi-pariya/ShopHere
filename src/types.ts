export type User = {
  name: string
  email: string
  password: string
}

export type Session = {
  email: string
  expiresAt: number
}

export type Product = {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating?: {
    rate: number
    count: number
  }
}

export type CartItem = Pick<Product, 'id' | 'title' | 'price' | 'image'> & {
  quantity: number
}

