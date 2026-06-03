'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { FilterSidebar } from '@/components/filter-sidebar'
import { LayoutGrid, List } from 'lucide-react'

export default function ShopPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid')

  const products = [
    {
      id: '1',
      title: 'Handwoven Wall Tapestry',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1578926314433-c6e7ad7514e8?w=500&h=500&fit=crop',
      rating: 4.8,
      reviews: 234,
      seller_name: 'Artisan Studio',
    },
    {
      id: '2',
      title: 'Ceramic Vase Set',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=500&fit=crop',
      rating: 4.9,
      reviews: 567,
      seller_name: 'Clay Masters',
    },
    {
      id: '3',
      title: 'Wooden Wall Shelves',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1595887712752-6d1a5e70c4d6?w=500&h=500&fit=crop',
      rating: 4.7,
      reviews: 342,
      seller_name: 'Wood Works',
    },
    {
      id: '4',
      title: 'Macramé Plant Hanger',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1578924960812-4fb6f1b3cb00?w=500&h=500&fit=crop',
      rating: 4.6,
      reviews: 189,
      seller_name: 'Fiber Arts Co',
    },
    {
      id: '5',
      title: 'Brass Wall Clock',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&h=500&fit=crop',
      rating: 4.8,
      reviews: 421,
      seller_name: 'Metal Crafts',
    },
    {
      id: '6',
      title: 'Hand-Painted Throw Pillow',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1578898657379-c3c3f34c6ff3?w=500&h=500&fit=crop',
      rating: 4.7,
      reviews: 276,
      seller_name: 'Textile Dreams',
    },
  ]

  return (
    <main>
      <Navbar />

      <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Shop Our Collection</h1>
            <p className="text-gray-600">Discover unique handcrafted items from talented artisans</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div>
              <FilterSidebar />
            </div>

            {/* Products */}
            <div className="lg:col-span-3">
              {/* Top Bar */}
              <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-lg shadow-md">
                <span className="text-gray-700 font-semibold">{products.length} products found</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setView('grid')}
                    className={`p-2 rounded ${view === 'grid' ? 'bg-amber-100 text-amber-600' : 'text-gray-600'
                      }`}
                  >
                    <LayoutGrid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setView('list')}
                    className={`p-2 rounded ${view === 'list' ? 'bg-amber-100 text-amber-600' : 'text-gray-600'
                      }`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Products Grid */}
              <div className={`grid gap-8 ${view === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                {products.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
