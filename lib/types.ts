export interface User {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  bio?: string
  role: 'buyer' | 'seller' | 'admin'
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  seller_id: string
  title: string
  description: string
  price: number
  category: string
  subcategory?: string
  materials: string[]
  dimensions?: string
  stock: number
  images: string[]
  rating: number
  total_reviews: number
  is_featured: boolean
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  buyer_id: string
  seller_id: string
  product_id: string
  quantity: number
  total_amount: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  stripe_payment_id?: string
  shipping_address: Address
  created_at: string
  updated_at: string
}

export interface Address {
  name: string
  phone: string
  email: string
  street: string
  city: string
  state: string
  postal_code: string
  country: string
}

export interface Review {
  id: string
  product_id: string
  order_id: string
  buyer_id: string
  rating: number
  comment: string
  images?: string[]
  created_at: string
  updated_at: string
}

export interface Seller {
  id: string
  user_id: string
  shop_name: string
  shop_description?: string
  shop_logo?: string
  shop_banner?: string
  verified: boolean
  total_sales: number
  total_earnings: number
  rating: number
  created_at: string
  updated_at: string
}

export interface Wallet {
  id: string
  user_id: string
  balance: number
  currency: string
  created_at: string
  updated_at: string
}

export interface CartItem {
  product_id: string
  quantity: number
  price: number
}

export interface Cart {
  items: CartItem[]
  total: number
}
