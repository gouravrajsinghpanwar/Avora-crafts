'use client'

import Link from 'next/link'
import { Heart, Share2, MessageCircle, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-4">
              ✨ Avora Crafts
            </h3>
            <p className="text-gray-400 text-sm">
              Discover authentic handcrafted home decor from artisans worldwide.
            </p>
            <div className="flex space-x-4 mt-4">
              <Heart className="w-5 h-5 cursor-pointer hover:text-amber-400" />
              <Share2 className="w-5 h-5 cursor-pointer hover:text-amber-400" />
              <MessageCircle className="w-5 h-5 cursor-pointer hover:text-amber-400" />
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/shop" className="hover:text-amber-400 transition">All Products</Link></li>
              <li><Link href="/shop?category=wall-art" className="hover:text-amber-400 transition">Wall Art</Link></li>
              <li><Link href="/shop?category=home-decor" className="hover:text-amber-400 transition">Home Decor</Link></li>
              <li><Link href="/shop?category=jewelry" className="hover:text-amber-400 transition">Jewelry</Link></li>
              <li><Link href="/shop?category=textiles" className="hover:text-amber-400 transition">Textiles</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-amber-400 transition">About Us</Link></li>
              <li><Link href="/sellers" className="hover:text-amber-400 transition">Become a Seller</Link></li>
              <li><Link href="/contact" className="hover:text-amber-400 transition">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-amber-400 transition">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>support@avoracrafts.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-400 mb-4">
            <Link href="/privacy" className="hover:text-amber-400 transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-amber-400 transition">Terms of Service</Link>
            <Link href="/refund" className="hover:text-amber-400 transition">Refund Policy</Link>
          </div>
          <div className="text-center text-gray-400 text-sm">
            <p>&copy; 2024 Avora Crafts. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
