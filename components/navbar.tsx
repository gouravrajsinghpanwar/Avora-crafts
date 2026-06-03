'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, User, Search, Menu, X, Heart } from 'lucide-react'
import { useCart } from '@/lib/store'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const cart = useCart()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-gradient-to-r from-amber-50 to-orange-50'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              ✨ Avora Crafts
            </Link>

            <div className="hidden md:flex items-center space-x-6">
              <Link href="/shop" className="text-gray-700 hover:text-amber-600 font-medium transition">
                Shop
              </Link>
              <Link href="/sellers" className="text-gray-700 hover:text-amber-600 font-medium transition">
                Sellers
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-amber-600 font-medium transition">
                About
              </Link>
            </div>
          </div>

          <div className="hidden md:flex items-center flex-1 mx-8">
            <div className="w-full relative">
              <input
                type="text"
                placeholder="Search handcrafted items..."
                className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-amber-500"
              />
              <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="hidden md:flex p-2 text-gray-700 hover:bg-amber-100 rounded-full transition">
              <Heart className="w-6 h-6" />
            </button>
            <Link
              href="/cart"
              className="relative p-2 text-gray-700 hover:bg-amber-100 rounded-full transition"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.items.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.items.length}
                </span>
              )}
            </Link>
            <Link
              href="/login"
              className="hidden md:flex p-2 text-gray-700 hover:bg-amber-100 rounded-full transition"
            >
              <User className="w-6 h-6" />
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/shop" className="block px-4 py-2 text-gray-700 hover:bg-amber-100 rounded">
              Shop
            </Link>
            <Link href="/sellers" className="block px-4 py-2 text-gray-700 hover:bg-amber-100 rounded">
              Sellers
            </Link>
            <Link href="/about" className="block px-4 py-2 text-gray-700 hover:bg-amber-100 rounded">
              About
            </Link>
            <Link href="/login" className="block px-4 py-2 text-gray-700 hover:bg-amber-100 rounded">
              Login
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
