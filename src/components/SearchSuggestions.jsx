import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Clock, TrendingUp, X } from 'lucide-react'
import { products, categories } from '../data/products'

const SearchSuggestions = ({ isOpen, onClose, searchQuery, onSearchChange }) => {
  const [suggestions, setSuggestions] = useState([])
  const [recentSearches, setRecentSearches] = useState([])
  const [trendingSearches] = useState([
    'Kaju Katli', 'Bikaner Bhujia', 'Gulab Jamun', 'Gift Box', 'Rasgulla'
  ])
  const navigate = useNavigate()
  const searchRef = useRef()

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem('bikaner-recent-searches')
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved))
      } catch (error) {
        console.error('Error loading recent searches:', error)
      }
    }
  }, [])

  useEffect(() => {
    if (searchQuery && searchQuery.length > 0) {
      const productSuggestions = products
        .filter(product => 
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
        .map(product => ({
          type: 'product',
          id: product.id,
          title: product.name,
          subtitle: `₹${product.price} • ${product.category.replace('-', ' ')}`,
          image: product.image
        }))

      const categorySuggestions = categories
        .filter(category => 
          category.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 3)
        .map(category => ({
          type: 'category',
          id: category.id,
          title: category.name,
          subtitle: category.description,
          icon: category.icon
        }))

      setSuggestions([...productSuggestions, ...categorySuggestions])
    } else {
      setSuggestions([])
    }
  }, [searchQuery])

  const handleSearch = (query) => {
    if (query.trim()) {
      // Add to recent searches
      const newRecentSearches = [
        query,
        ...recentSearches.filter(search => search !== query)
      ].slice(0, 5)
      
      setRecentSearches(newRecentSearches)
      localStorage.setItem('bikaner-recent-searches', JSON.stringify(newRecentSearches))
      
      navigate(`/products?search=${encodeURIComponent(query)}`)
      onClose()
    }
  }

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'product') {
      navigate(`/product/${suggestion.id}`)
    } else if (suggestion.type === 'category') {
      navigate(`/products/${suggestion.id}`)
    }
    onClose()
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem('bikaner-recent-searches')
  }

  if (!isOpen) return null

  return (
    <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-b-lg shadow-xl z-50 max-h-96 overflow-y-auto">
      {/* Search Results */}
      {suggestions.length > 0 && (
        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Search Results</h3>
          <div className="space-y-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={`${suggestion.type}-${suggestion.id}`}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg text-left transition-colors"
              >
                {suggestion.type === 'product' ? (
                  <img
                    src={suggestion.image}
                    alt={suggestion.title}
                    className="w-10 h-10 object-cover rounded"
                    onError={(e) => {
                      e.target.src = `https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100&h=100&fit=crop&crop=food`
                    }}
                  />
                ) : (
                  <div className="w-10 h-10 bg-orange-100 rounded flex items-center justify-center text-lg">
                    {suggestion.icon}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{suggestion.title}</p>
                  <p className="text-sm text-gray-600 truncate">{suggestion.subtitle}</p>
                </div>
                <Search size={16} className="text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {searchQuery && suggestions.length === 0 && (
        <div className="p-4 text-center">
          <p className="text-gray-500 mb-2">No products found for "{searchQuery}"</p>
          <button
            onClick={() => handleSearch(searchQuery)}
            className="text-orange-600 hover:text-orange-700 font-medium"
          >
            Search anyway
          </button>
        </div>
      )}

      {/* Recent Searches */}
      {!searchQuery && recentSearches.length > 0 && (
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Clock size={16} />
              Recent Searches
            </h3>
            <button
              onClick={clearRecentSearches}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Clear
            </button>
          </div>
          <div className="space-y-1">
            {recentSearches.map((search, index) => (
              <button
                key={index}
                onClick={() => {
                  onSearchChange(search)
                  handleSearch(search)
                }}
                className="w-full flex items-center gap-2 p-2 hover:bg-gray-50 rounded text-left transition-colors"
              >
                <Clock size={14} className="text-gray-400" />
                <span className="text-gray-700">{search}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Trending Searches */}
      {!searchQuery && (
        <div className="p-4 border-t border-gray-100">
          <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <TrendingUp size={16} />
            Trending Searches
          </h3>
          <div className="flex flex-wrap gap-2">
            {trendingSearches.map((search, index) => (
              <button
                key={index}
                onClick={() => {
                  onSearchChange(search)
                  handleSearch(search)
                }}
                className="px-3 py-1.5 bg-orange-50 text-orange-700 rounded-full text-sm hover:bg-orange-100 transition-colors"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Popular Categories */}
      {!searchQuery && (
        <div className="p-4 border-t border-gray-100">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Popular Categories</h3>
          <div className="grid grid-cols-2 gap-2">
            {categories.slice(0, 4).map(category => (
              <button
                key={category.id}
                onClick={() => {
                  navigate(`/products/${category.id}`)
                  onClose()
                }}
                className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded text-left transition-colors"
              >
                <span className="text-lg">{category.icon}</span>
                <span className="text-sm text-gray-700 truncate">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchSuggestions