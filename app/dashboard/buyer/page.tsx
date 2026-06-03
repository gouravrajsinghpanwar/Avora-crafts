'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Package, TrendingUp, Heart, Settings, LogOut, Plus } from 'lucide-react'
import Link from 'next/link'

export default function BuyerDashboard() {
  const orders = [
    {
      id: '1',
      number: '#2024-001234',
      date: 'June 1, 2024',
      total: 299.99,
      status: 'Delivered',
      items: 3,
    },
    {
      id: '2',
      number: '#2024-001233',
      date: 'May 28, 2024',
      total: 159.99,
      status: 'In Transit',
      items: 1,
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
                    JD
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">John Doe</p>
                    <p className="text-sm text-gray-600">john@example.com</p>
                  </div>
                </div>

                <nav className="space-y-2 border-t pt-6">
                  <Link
                    href="/dashboard/buyer"
                    className="flex items-center space-x-3 px-4 py-2 bg-amber-50 text-amber-600 rounded-lg font-semibold"
                  >
                    <Package className="w-5 h-5" />
                    <span>My Orders</span>
                  </Link>
                  <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <Heart className="w-5 h-5" />
                    <span>Wishlist</span>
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
                  <p className="text-gray-600 text-sm">Total Orders</p>
                  <p className="text-3xl font-bold text-gray-900">12</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <TrendingUp className="w-8 h-8 text-green-600 mb-2" />
                  <p className="text-gray-600 text-sm">Total Spent</p>
                  <p className="text-3xl font-bold text-gray-900">$2,459.88</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <Heart className="w-8 h-8 text-red-600 mb-2" />
                  <p className="text-gray-600 text-sm">Wishlist Items</p>
                  <p className="text-3xl font-bold text-gray-900">8</p>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Orders</h2>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-semibold text-gray-900">{order.number}</p>
                          <p className="text-sm text-gray-600">{order.date}</p>
                        </div>
                        <span
                          className={`px-4 py-1 rounded-full text-sm font-semibold ${order.status === 'Delivered'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-blue-100 text-blue-800'
                            }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 text-sm">{order.items} items</span>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">${order.total}</p>
                          <button className="text-amber-600 text-sm font-semibold hover:text-amber-700">
                            View Details →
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
