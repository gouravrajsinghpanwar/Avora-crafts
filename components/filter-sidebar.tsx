'use client'

import { useState } from 'react'
import { Filter, ChevronDown } from 'lucide-react'

interface FilterProps {
  onFilterChange?: (filters: any) => void
}

export function FilterSidebar({ onFilterChange }: FilterProps) {
  const [openFilters, setOpenFilters] = useState<string[]>(['category'])

  const toggleFilter = (filter: string) => {
    setOpenFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    )
  }

  return (
    <div className="w-full lg:w-64 bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Filter className="w-5 h-5 text-amber-600" />
        <h3 className="font-bold text-lg">Filters</h3>
      </div>

      {/* Category */}
      <div className="mb-6">
        <button
          onClick={() => toggleFilter('category')}
          className="flex items-center justify-between w-full py-3 font-semibold text-gray-800 hover:text-amber-600"
        >
          <span>Category</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${openFilters.includes('category') ? 'rotate-180' : ''
              }`}
          />
        </button>
        {openFilters.includes('category') && (
          <div className="space-y-2 pl-4 border-l-2 border-amber-200">
            {['Wall Art', 'Home Decor', 'Jewelry', 'Textiles', 'Pottery'].map((cat) => (
              <label key={cat} className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span className="text-gray-700">{cat}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <button
          onClick={() => toggleFilter('price')}
          className="flex items-center justify-between w-full py-3 font-semibold text-gray-800 hover:text-amber-600"
        >
          <span>Price Range</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${openFilters.includes('price') ? 'rotate-180' : ''
              }`}
          />
        </button>
        {openFilters.includes('price') && (
          <div className="space-y-2 pl-4 border-l-2 border-amber-200">
            {['Under $50', '$50 - $100', '$100 - $250', '$250+'].map((range) => (
              <label key={range} className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span className="text-gray-700">{range}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="mb-6">
        <button
          onClick={() => toggleFilter('rating')}
          className="flex items-center justify-between w-full py-3 font-semibold text-gray-800 hover:text-amber-600"
        >
          <span>Rating</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${openFilters.includes('rating') ? 'rotate-180' : ''
              }`}
          />
        </button>
        {openFilters.includes('rating') && (
          <div className="space-y-2 pl-4 border-l-2 border-amber-200">
            {['4★ & Up', '3★ & Up', '2★ & Up', '1★ & Up'].map((rating) => (
              <label key={rating} className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span className="text-gray-700">{rating}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Materials */}
      <div className="mb-6">
        <button
          onClick={() => toggleFilter('materials')}
          className="flex items-center justify-between w-full py-3 font-semibold text-gray-800 hover:text-amber-600"
        >
          <span>Materials</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${openFilters.includes('materials') ? 'rotate-180' : ''
              }`}
          />
        </button>
        {openFilters.includes('materials') && (
          <div className="space-y-2 pl-4 border-l-2 border-amber-200">
            {['Wood', 'Metal', 'Clay', 'Fabric', 'Mixed'].map((mat) => (
              <label key={mat} className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span className="text-gray-700">{mat}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
