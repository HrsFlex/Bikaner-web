import React, { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

const WhatsAppButton = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  const { items, getCartTotal } = useCart()

  const whatsappNumber = '+919876543211' // Business WhatsApp number
  const businessName = 'Bikaner Sweet Shop'

  const getQuickMessages = () => [
    {
      id: 1,
      title: 'General Inquiry',
      message: `Hi ${businessName}! I have a general inquiry about your products.`
    },
    {
      id: 2,
      title: 'Order Status',
      message: `Hi ${businessName}! I would like to check the status of my order.`
    },
    {
      id: 3,
      title: 'Bulk Order',
      message: `Hi ${businessName}! I'm interested in placing a bulk order. Please provide details.`
    },
    {
      id: 4,
      title: 'Custom Gift Box',
      message: `Hi ${businessName}! I would like to create a custom gift box. Can you help?`
    }
  ]

  const sendCartToWhatsApp = () => {
    if (items.length === 0) {
      alert('Your cart is empty. Add some items first!')
      return
    }

    let message = `Hi ${businessName}! I would like to place an order:\n\n`
    
    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`
      message += `   Quantity: ${item.quantity}\n`
      message += `   Price: ₹${item.price} each\n`
      message += `   Subtotal: ₹${item.price * item.quantity}\n\n`
    })
    
    message += `Total Amount: ₹${getCartTotal()}\n\n`
    message += `Please confirm availability and delivery details.`

    const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    setIsExpanded(false)
  }

  const sendQuickMessage = (messageText) => {
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodeURIComponent(messageText)}`
    window.open(whatsappUrl, '_blank')
    setIsExpanded(false)
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Expanded Menu */}
      {isExpanded && (
        <div className="mb-4 bg-white rounded-lg shadow-xl border border-gray-200 p-4 w-80 max-w-[calc(100vw-3rem)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Contact us on WhatsApp</h3>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-3">
            {/* Send Cart Button */}
            {items.length > 0 && (
              <button
                onClick={sendCartToWhatsApp}
                className="w-full p-3 bg-green-50 border border-green-200 rounded-lg text-left hover:bg-green-100 transition-colors"
              >
                <div className="font-medium text-green-800">Send Cart ({items.length} items)</div>
                <div className="text-sm text-green-600">Total: ₹{getCartTotal()}</div>
              </button>
            )}

            {/* Quick Messages */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Quick messages:</p>
              {getQuickMessages().map(msg => (
                <button
                  key={msg.id}
                  onClick={() => sendQuickMessage(msg.message)}
                  className="w-full p-2 text-left text-sm text-gray-700 hover:bg-gray-50 rounded border border-gray-200 transition-colors"
                >
                  {msg.title}
                </button>
              ))}
            </div>

            {/* Business Info */}
            <div className="pt-3 border-t border-gray-200">
              <div className="text-xs text-gray-500">
                <p><strong>Phone:</strong> {whatsappNumber}</p>
                <p><strong>Hours:</strong> 9 AM - 9 PM</p>
                <p><strong>Response:</strong> Usually within 1 hour</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 ${
          isExpanded ? 'bg-green-600' : ''
        }`}
        title="Chat with us on WhatsApp"
      >
        {isExpanded ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Notification Badge */}
      {items.length > 0 && !isExpanded && (
        <div className="absolute -top-2 -left-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-medium">
          {items.length}
        </div>
      )}
    </div>
  )
}

export default WhatsAppButton