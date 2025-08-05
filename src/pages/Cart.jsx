import React from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart()

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(id)
    } else {
      updateQuantity(id, newQuantity)
    }
  }

  const deliveryFee = getCartTotal() >= 500 ? 0 : 50
  const totalWithDelivery = getCartTotal() + deliveryFee

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="mb-8">
              <ShoppingBag className="mx-auto text-gray-400 mb-4" size={64} />
              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-2">Your cart is empty</h2>
              <p className="text-gray-600">Looks like you haven't added any sweets to your cart yet.</p>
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
            <h1 className="text-3xl font-playfair font-bold text-gray-900 mb-2">Shopping Cart</h1>
            <p className="text-gray-600">{items.length} items in your cart</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-900">Cart Items</h2>
                    <button
                      onClick={clearCart}
                      className="text-sm text-red-600 hover:text-red-700 font-medium"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-gray-200">
                  {items.map((item) => (
                    <div key={item.id} className="p-6">
                      <div className="flex items-center space-x-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                          onError={(e) => {
                            e.target.src = `https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=150&h=150&fit=crop&crop=food`
                          }}
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-medium text-gray-900 truncate">{item.name}</h3>
                          <p className="text-gray-600">₹{item.price} each</p>
                        </div>

                        <div className="flex items-center space-x-3">
                          {/* Quantity Controls */}
                          <div className="quantity-selector">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              className="p-2 hover:bg-gray-100 transition-colors"
                            >
                              <Minus size={16} />
                            </button>
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 0)}
                              className="w-16 text-center border-0 focus:ring-0 py-2"
                              min="0"
                            />
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              className="p-2 hover:bg-gray-100 transition-colors"
                            >
                              <Plus size={16} />
                            </button>
                          </div>

                          {/* Item Total */}
                          <div className="text-right min-w-[80px]">
                            <p className="text-lg font-semibold text-gray-900">
                              ₹{item.price * item.quantity}
                            </p>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">₹{getCartTotal()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-medium">
                      {deliveryFee === 0 ? (
                        <span className="text-green-600">Free</span>
                      ) : (
                        `₹${deliveryFee}`
                      )}
                    </span>
                  </div>
                  {deliveryFee > 0 && (
                    <p className="text-sm text-orange-600">
                      Add ₹{500 - getCartTotal()} more for free delivery
                    </p>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-gray-900">₹{totalWithDelivery}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link to="/checkout" className="w-full btn btn-primary">
                    Proceed to Checkout
                  </Link>
                  <Link to="/products" className="w-full btn btn-outline">
                    Continue Shopping
                  </Link>
                </div>

                {/* Delivery Info */}
                <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">Delivery Information</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Same day delivery available</li>
                    <li>• Free delivery on orders above ₹500</li>
                    <li>• Delivery within Jabalpur city limits</li>
                    <li>• Fresh products guaranteed</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Suggested Products */}
          <div className="mt-12">
            <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* This would typically show related products */}
              <div className="bg-white rounded-lg shadow-md p-4 text-center">
                <div className="w-full h-32 bg-gray-200 rounded-lg mb-3"></div>
                <h3 className="font-medium text-gray-900 mb-1">Recommended Product</h3>
                <p className="text-sm text-gray-600 mb-2">Similar to items in your cart</p>
                <button className="btn btn-primary btn-sm w-full">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart