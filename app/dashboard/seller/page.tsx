'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { TrendingUp, Package, DollarSign, Settings, LogOut, Plus, Edit, Trash2 } from 'lucide-react'
import Link from 'next/link'

export default function SellerDashboard() {
  const products = [
    {
      id: '1',
      title: 'Handwoven Wall Tapestry',
      price: 89.99,
      sold: 24,
      rating: 4.8,
    },
    {
      id: '2',
      title: 'Ceramic Vase Set',
      price: 129.99,
      sold: 18,
      rating: 4.9,
    },
  ]

  return (
    <main>
      <Navbar />

      <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    AC
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Artisan Shop</p>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 mt-1">
                      ✓ Verified
                    </span>
                  </div>
                </div>

                <nav className="space-y-2 border-t pt-6">
                  <Link
                    href="/dashboard/seller"
                    className="flex items-center space-x-3 px-4 py-2 bg-amber-50 text-amber-600 rounded-lg font-semibold"
                  >
                    <TrendingUp className="w-5 h-5" />
                    <span>Dashboard</span>
                  </Link>
                  <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <Package className="w-5 h-5" />
                    <span>Products</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <DollarSign className="w-5 h-5" />
                    <span>Earnings</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <Settings className="w-5 h-5" />
                    <span>Settings</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition font-semibold">
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                  </button>
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <Package className="w-8 h-8 text-amber-600 mb-2" />
                  <p className="text-gray-600 text-sm">Total Products</p>
                  <p className="text-3xl font-bold text-gray-900">24</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <TrendingUp className="w-8 h-8 text-green-600 mb-2" />
                  <p className="text-gray-600 text-sm">Total Sales</p>
                  <p className="text-3xl font-bold text-gray-900">156</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <DollarSign className="w-8 h-8 text-blue-600 mb-2" />
                  <p className="text-gray-600 text-sm">Earnings</p>
                  <p className="text-3xl font-bold text-gray-900">$8,432.50</p>
                </div>
              </div>

              {/* Add Product */}
              <Link
                href="/dashboard/seller/add-product"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold px-6 py-3 rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all"
              >
                <Plus className="w-5 h-5" />
                <span>Add New Product</span>
              </Link>

              {/* Products */}
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Products</h2>
                <div className="space-y-4">
                  {products.map((product) => (
                    <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{product.title}</p>
                          <p className="text-sm text-gray-600">${product.price} • {product.sold} sold • ⭐ {product.rating}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-amber-600 hover:bg-amber-50 rounded transition">
                            <Edit className="w-5 h-5" />
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded transition">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
