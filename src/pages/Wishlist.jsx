import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, ArrowLeft, X } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useNotification } from '../context/NotificationContext'

const Wishlist = () => {
  const { items, removeFromWishlist, clearWishlist } = useWishlist()
  const { addToCart, isInCart } = useCart()
  const { success } = useNotification()

  const handleAddToCart = (product) => {
    addToCart(product, 1)
    success(`${product.name} added to cart!`)
  }

  const handleRemoveFromWishlist = (product) => {
    removeFromWishlist(product.id)
    success(`${product.name} removed from wishlist`)
  }

  const handleMoveAllToCart = () => {
    let addedCount = 0
    items.forEach(item => {
      if (!isInCart(item.id)) {
        addToCart(item, 1)
        addedCount++
      }
    })
    if (addedCount > 0) {
      success(`${addedCount} items moved to cart!`)
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="mb-8">
              <Heart className="mx-auto text-gray-400 mb-4" size={64} />
              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
              <p className="text-gray-600">Start adding products you love to your wishlist.</p>
            </div>
            <Link to="/products" className="btn btn-primary">
              <ArrowLeft className="mr-2" size={18} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-playfair font-bold text-gray-900 mb-2">My Wishlist</h1>
                <p className="text-gray-600">{items.length} items in your wishlist</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleMoveAllToCart}
                  className="btn btn-primary"
                  disabled={items.every(item => isInCart(item.id))}
                >
                  <ShoppingCart className="mr-2" size={18} />
                  Move all to Cart
                </button>
                <button
                  onClick={() => {
                    clearWishlist()
                    success('Wishlist cleared')
                  }}
                  className="btn btn-outline text-red-600 border-red-600 hover:bg-red-600 hover:text-white"
                >
                  Clear Wishlist
                </button>
              </div>
            </div>
          </div>

          {/* Wishlist Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <Link to={`/product/${item.id}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = `https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&crop=food`
                      }}
                    />
                  </Link>
                  
                  {/* Remove from Wishlist */}
                  <button
                    onClick={() => handleRemoveFromWishlist(item)}
                    className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
                  >
                    <X size={16} className="text-gray-600" />
                  </button>
                  
                  {/* Availability Status */}
                  {item.availability === 'out-of-stock' && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-semibold">Out of Stock</span>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <Link to={`/product/${item.id}`}>
                    <h3 className="font-semibold text-gray-900 mb-2 hover:text-orange-600 transition-colors line-clamp-2">
                      {item.name}
                    </h3>
                  </Link>
                  
                  <p className="text-sm text-gray-600 mb-2 capitalize">{item.category.replace('-', ' ')}</p>
                  
                  {/* Price */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                    {item.originalPrice && item.originalPrice > item.price && (
                      <span className="text-sm text-gray-500 line-through">₹{item.originalPrice}</span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    <button
                      onClick={() => handleAddToCart(item)}
                      disabled={item.availability === 'out-of-stock'}
                      className={`w-full btn ${
                        item.availability === 'out-of-stock'
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : isInCart(item.id)
                          ? 'bg-green-500 text-white hover:bg-green-600'
                          : 'btn-primary'
                      } py-2 text-sm`}
                    >
                      {item.availability === 'out-of-stock' ? (
                        'Out of Stock'
                      ) : isInCart(item.id) ? (
                        'In Cart'
                      ) : (
                        <>
                          <ShoppingCart size={16} />
                          Add to Cart
                        </>
                      )}
                    </button>
                    
                    <button
                      onClick={() => handleRemoveFromWishlist(item)}
                      className="w-full btn btn-outline text-red-600 border-red-600 hover:bg-red-600 hover:text-white py-2 text-sm"
                    >
                      Remove from Wishlist
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Related Products Suggestion */}
          <div className="mt-12">
            <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">You might also like</h2>
            <div className="text-center py-8 bg-white rounded-lg">
              <p className="text-gray-600 mb-4">Discover more products you'll love</p>
              <Link to="/products" className="btn btn-primary">
                Browse All Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Wishlist