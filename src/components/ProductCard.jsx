import React from 'react'
import { Link } from 'react-router-dom'
import { Star, ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useNotification } from '../context/NotificationContext'

const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const { success } = useNotification()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
    success(`${product.name} added to cart!`)
  }

  const handleWishlistToggle = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      success(`${product.name} removed from wishlist`)
    } else {
      addToWishlist(product)
      success(`${product.name} added to wishlist!`)
    }
  }

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Link to={`/product/${product.id}`} className="product-card group">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src = `https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&crop=food`
          }}
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="badge badge-new">NEW</span>
          )}
          {product.isBestseller && (
            <span className="badge badge-bestseller">BESTSELLER</span>
          )}
          {discountPercentage > 0 && (
            <span className="badge badge-discount">{discountPercentage}% OFF</span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handleWishlistToggle}
            className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
          >
            <Heart 
              size={16} 
              className={`${
                isInWishlist(product.id) 
                  ? 'text-red-500 fill-current' 
                  : 'text-gray-600 hover:text-red-500'
              } transition-colors`} 
            />
          </button>
        </div>

        {/* Availability Status */}
        {product.availability === 'out-of-stock' && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-semibold">Out of Stock</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{product.description}</p>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={`${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Weight */}
        <p className="text-xs text-gray-500 mb-2">{product.weight}</p>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="price-current">₹{product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="price-original">₹{product.originalPrice}</span>
            )}
          </div>
          {discountPercentage > 0 && (
            <span className="price-discount">Save {discountPercentage}%</span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.availability === 'out-of-stock'}
          className={`w-full btn ${
            product.availability === 'out-of-stock'
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : isInCart(product.id)
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'btn-primary'
          } py-2 text-sm`}
        >
          {product.availability === 'out-of-stock' ? (
            'Out of Stock'
          ) : isInCart(product.id) ? (
            'Added to Cart'
          ) : (
            <>
              <ShoppingCart size={16} />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </Link>
  )
}

export default ProductCard