export type Product = {
  id: number
  name: string
  category: string
  price: number
  description: string
  image: string
  size?: string
  badge?: string
  inStock: boolean
}

export type CartItem = {
  product: Product
  quantity: number
}
