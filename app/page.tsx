import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import Link from 'next/link'
import { ArrowRight, Star, Sparkles } from 'lucide-react'

export default function Home() {
  const featuredProducts = [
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

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 mb-6 border border-amber-200">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-semibold text-amber-600">Discover Unique Crafts</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Handcrafted Artistry, <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Delivered to You</span>
              </h1>

              <p className="text-xl text-gray-700 mb-8">
                Discover exquisite handmade home decor from talented artisans worldwide. Each piece tells a story of craftsmanship and dedication.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Start Shopping
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  href="/sellers"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-amber-600 font-bold rounded-lg border-2 border-amber-600 hover:bg-amber-50 transition-all duration-200"
                >
                  Become a Seller
                </Link>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1578926314433-c6e7ad7514e8?w=600&h=600&fit=crop"
                alt="Hero"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <div>
                    <p className="font-bold text-gray-900">4.8/5</p>
                    <p className="text-sm text-gray-600">2,500+ Reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {['Wall Art', 'Home Decor', 'Jewelry', 'Textiles', 'Pottery'].map((cat) => (
              <Link
                key={cat}
                href={`/shop?category=${cat.toLowerCase()}`}
                className="group bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="text-4xl mb-3">{'🎨'}</div>
                <p className="font-semibold text-gray-800 group-hover:text-amber-600 transition">{cat}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold">Featured Products</h2>
            <Link href="/shop" className="text-amber-600 font-semibold hover:text-amber-700 flex items-center space-x-2">
              <span>View All</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Avora Crafts?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎨',
                title: 'Authentic Handmade',
                desc: 'Each item is handcrafted with care by skilled artisans.',
              },
              {
                icon: '🌍',
                title: 'Global Community',
                desc: 'Support artisans from around the world in one place.',
              },
              {
                icon: '✨',
                title: 'Premium Quality',
                desc: 'Rigorous quality checks ensure excellence in every product.',
              },
              {
                icon: '🚚',
                title: 'Fast Shipping',
                desc: 'Quick and secure delivery to your doorstep.',
              },
              {
                icon: '💳',
                title: 'Secure Payment',
                desc: 'Safe and encrypted transactions for peace of mind.',
              },
              {
                icon: '🤝',
                title: '24/7 Support',
                desc: 'Dedicated customer support team always ready to help.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 text-center hover:shadow-lg transition-all">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 opacity-90">
            Get exclusive offers and discover new artisan collections directly in your inbox.
          </p>
          <form className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-amber-600 font-bold rounded-lg hover:bg-gray-100 transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
