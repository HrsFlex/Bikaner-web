import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, CreditCard, Truck, CheckCircle } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Checkout = () => {
  const { items, getCartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [orderPlaced, setOrderPlaced] = useState(false)
  
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    landmark: '',
    area: '',
    pincode: '',
    deliveryTime: 'same-day'
  })

  const [paymentInfo, setPaymentInfo] = useState({
    method: 'cod',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  })

  const deliveryFee = getCartTotal() >= 500 ? 0 : 50
  const totalWithDelivery = getCartTotal() + deliveryFee

  const handleDeliveryInfoChange = (field, value) => {
    setDeliveryInfo(prev => ({ ...prev, [field]: value }))
  }

  const handlePaymentInfoChange = (field, value) => {
    setPaymentInfo(prev => ({ ...prev, [field]: value }))
  }

  const handlePlaceOrder = () => {
    // Simulate order processing
    setOrderPlaced(true)
    clearCart()
    setTimeout(() => {
      navigate('/')
    }, 3000)
  }

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-4">No items to checkout</h2>
            <p className="text-gray-600 mb-6">Add some items to your cart first.</p>
            <Link to="/products" className="btn btn-primary">
              <ArrowLeft className="mr-2" size={18} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <CheckCircle className="mx-auto text-green-500 mb-6" size={80} />
            <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-4">Order Placed Successfully!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for your order. We'll call you shortly to confirm the details and delivery time.
            </p>
            <div className="bg-white rounded-lg p-6 shadow-md mb-6">
              <h3 className="font-semibold mb-2">Order Summary</h3>
              <p className="text-sm text-gray-600">Order ID: #BKN{Date.now()}</p>
              <p className="text-sm text-gray-600">Total: ₹{totalWithDelivery}</p>
              <p className="text-sm text-gray-600">Expected delivery: Today, 6-8 PM</p>
            </div>
            <p className="text-sm text-gray-500">Redirecting to home page...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link to="/cart" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
              <ArrowLeft className="mr-2" size={20} />
              Back to Cart
            </Link>
            <h1 className="text-3xl font-playfair font-bold text-gray-900">Checkout</h1>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className={`flex items-center ${currentStep >= 1 ? 'text-orange-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep >= 1 ? 'bg-orange-600 text-white' : 'bg-gray-300 text-gray-600'
                }`}>1</div>
                <span className="ml-2 font-medium">Delivery</span>
              </div>
              <div className="w-12 h-px bg-gray-300"></div>
              <div className={`flex items-center ${currentStep >= 2 ? 'text-orange-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep >= 2 ? 'bg-orange-600 text-white' : 'bg-gray-300 text-gray-600'
                }`}>2</div>
                <span className="ml-2 font-medium">Payment</span>
              </div>
              <div className="w-12 h-px bg-gray-300"></div>
              <div className={`flex items-center ${currentStep >= 3 ? 'text-orange-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep >= 3 ? 'bg-orange-600 text-white' : 'bg-gray-300 text-gray-600'
                }`}>3</div>
                <span className="ml-2 font-medium">Review</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Step 1: Delivery Information */}
              {currentStep === 1 && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center mb-6">
                    <MapPin className="text-orange-600 mr-3" size={24} />
                    <h2 className="text-xl font-semibold text-gray-900">Delivery Information</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        value={deliveryInfo.name}
                        onChange={(e) => handleDeliveryInfoChange('name', e.target.value)}
                        className="form-input"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="form-label">Phone Number *</label>
                      <input
                        type="tel"
                        value={deliveryInfo.phone}
                        onChange={(e) => handleDeliveryInfoChange('phone', e.target.value)}
                        className="form-input"
                        placeholder="+91 9876543210"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        value={deliveryInfo.email}
                        onChange={(e) => handleDeliveryInfoChange('email', e.target.value)}
                        className="form-input"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="form-label">Complete Address *</label>
                      <textarea
                        value={deliveryInfo.address}
                        onChange={(e) => handleDeliveryInfoChange('address', e.target.value)}
                        className="form-input"
                        rows="3"
                        placeholder="House/Flat No., Street Name"
                        required
                      />
                    </div>
                    <div>
                      <label className="form-label">Landmark</label>
                      <input
                        type="text"
                        value={deliveryInfo.landmark}
                        onChange={(e) => handleDeliveryInfoChange('landmark', e.target.value)}
                        className="form-input"
                        placeholder="Near landmark"
                      />
                    </div>
                    <div>
                      <label className="form-label">Area *</label>
                      <select
                        value={deliveryInfo.area}
                        onChange={(e) => handleDeliveryInfoChange('area', e.target.value)}
                        className="form-input"
                        required
                      >
                        <option value="">Select Area</option>
                        <option value="civil-lines">Civil Lines</option>
                        <option value="vijay-nagar">Vijay Nagar</option>
                        <option value="russell-chowk">Russell Chowk</option>
                        <option value="napier-town">Napier Town</option>
                        <option value="sadar-bazaar">Sadar Bazaar</option>
                        <option value="madan-mahal">Madan Mahal</option>
                        <option value="wright-town">Wright Town</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="form-label">Delivery Time *</label>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="deliveryTime"
                            value="same-day"
                            checked={deliveryInfo.deliveryTime === 'same-day'}
                            onChange={(e) => handleDeliveryInfoChange('deliveryTime', e.target.value)}
                            className="mr-2"
                          />
                          Same Day Delivery (₹20 extra)
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="deliveryTime"
                            value="next-day"
                            checked={deliveryInfo.deliveryTime === 'next-day'}
                            onChange={(e) => handleDeliveryInfoChange('deliveryTime', e.target.value)}
                            className="mr-2"
                          />
                          Next Day Delivery (Free)
                        </label>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentStep(2)}
                    className="btn btn-primary"
                    disabled={!deliveryInfo.name || !deliveryInfo.phone || !deliveryInfo.address || !deliveryInfo.area}
                  >
                    Continue to Payment
                  </button>
                </div>
              )}

              {/* Step 2: Payment Information */}
              {currentStep === 2 && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center mb-6">
                    <CreditCard className="text-orange-600 mr-3" size={24} />
                    <h2 className="text-xl font-semibold text-gray-900">Payment Method</h2>
                  </div>

                  <div className="space-y-4 mb-6">
                    <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentInfo.method === 'cod'}
                        onChange={(e) => handlePaymentInfoChange('method', e.target.value)}
                        className="mr-3"
                      />
                      <div>
                        <p className="font-medium">Cash on Delivery</p>
                        <p className="text-sm text-gray-600">Pay when your order arrives</p>
                      </div>
                    </label>

                    <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="online"
                        checked={paymentInfo.method === 'online'}
                        onChange={(e) => handlePaymentInfoChange('method', e.target.value)}
                        className="mr-3"
                      />
                      <div>
                        <p className="font-medium">Online Payment</p>
                        <p className="text-sm text-gray-600">Pay now using UPI, Cards, or Net Banking</p>
                      </div>
                    </label>
                  </div>

                  {paymentInfo.method === 'online' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                      <div className="md:col-span-2">
                        <label className="form-label">Card Number</label>
                        <input
                          type="text"
                          value={paymentInfo.cardNumber}
                          onChange={(e) => handlePaymentInfoChange('cardNumber', e.target.value)}
                          className="form-input"
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>
                      <div>
                        <label className="form-label">Expiry Date</label>
                        <input
                          type="text"
                          value={paymentInfo.expiryDate}
                          onChange={(e) => handlePaymentInfoChange('expiryDate', e.target.value)}
                          className="form-input"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="form-label">CVV</label>
                        <input
                          type="text"
                          value={paymentInfo.cvv}
                          onChange={(e) => handlePaymentInfoChange('cvv', e.target.value)}
                          className="form-input"
                          placeholder="123"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="form-label">Name on Card</label>
                        <input
                          type="text"
                          value={paymentInfo.nameOnCard}
                          onChange={(e) => handlePaymentInfoChange('nameOnCard', e.target.value)}
                          className="form-input"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-4">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="btn btn-outline"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="btn btn-primary"
                    >
                      Review Order
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Order Review */}
              {currentStep === 3 && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center mb-6">
                    <CheckCircle className="text-orange-600 mr-3" size={24} />
                    <h2 className="text-xl font-semibold text-gray-900">Review Your Order</h2>
                  </div>

                  {/* Order Items */}
                  <div className="mb-6">
                    <h3 className="font-medium text-gray-900 mb-3">Order Items</h3>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-200">
                          <div className="flex items-center space-x-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 object-cover rounded"
                              onError={(e) => {
                                e.target.src = `https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100&h=100&fit=crop&crop=food`
                              }}
                            />
                            <div>
                              <p className="font-medium">{item.name}</p>
                              <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                            </div>
                          </div>
                          <p className="font-medium">₹{item.price * item.quantity}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Details */}
                  <div className="mb-6">
                    <h3 className="font-medium text-gray-900 mb-3">Delivery Details</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p><strong>{deliveryInfo.name}</strong></p>
                      <p>{deliveryInfo.phone}</p>
                      <p>{deliveryInfo.address}</p>
                      <p>{deliveryInfo.area}</p>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="btn btn-outline"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="btn btn-primary"
                    >
                      Place Order
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({items.length} items)</span>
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
                  {deliveryInfo.deliveryTime === 'same-day' && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Same Day Delivery</span>
                      <span className="font-medium">₹20</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-gray-900">
                      ₹{totalWithDelivery + (deliveryInfo.deliveryTime === 'same-day' ? 20 : 0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout