'use client'

import { Star, ShoppingCart, Heart } from 'lucide-react'
import Link from 'next/link'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/lib/store'

interface ProductCardProps {
  id: string
  title: string
  price: number
  image: string
  rating: number
  reviews: number
  seller_name: string
}

export function ProductCard({
  id,
  title,
  price,
  image,
  rating,
  reviews,
  seller_name,
}: ProductCardProps) {
  const cart = useCart()

  const handleAddToCart = () => {
    cart.addItem({
      product_id: id,
      quantity: 1,
      price,
    })
  }

  return (
    <div className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative h-64 bg-gray-200 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition">
          <Heart className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-amber-600 font-semibold mb-1">by {seller_name}</p>
        <Link href={`/product/${id}`}>
          <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 hover:text-amber-600 transition">
            {title}
          </h3>
        </Link>

        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                  }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600 ml-2">({reviews})</span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-xl font-bold text-gray-900">{formatPrice(price)}</span>
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-2 rounded-lg font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  )
}
