import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      
      setTimeout(() => {
        setIsSubmitted(false)
      }, 3000)
    }, 1000)
  }

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-orange-500" />,
      title: 'Visit Our Store',
      details: [
        '123, Gandhi Chowk',
        'Civil Lines, Jabalpur',
        'Madhya Pradesh - 482001'
      ]
    },
    {
      icon: <Phone className="w-6 h-6 text-orange-500" />,
      title: 'Call Us',
      details: [
        '+91 9876543210',
        '+91 9876543211',
        'Landline: 0761-1234567'
      ]
    },
    {
      icon: <Mail className="w-6 h-6 text-orange-500" />,
      title: 'Email Us',
      details: [
        'info@bikanerjabalpur.com',
        'orders@bikanerjabalpur.com',
        'support@bikanerjabalpur.com'
      ]
    },
    {
      icon: <Clock className="w-6 h-6 text-orange-500" />,
      title: 'Store Hours',
      details: [
        'Monday - Saturday: 9:00 AM - 9:00 PM',
        'Sunday: 10:00 AM - 8:00 PM',
        'Festivals: 8:00 AM - 10:00 PM'
      ]
    }
  ]

  const deliveryAreas = [
    'Civil Lines', 'Vijay Nagar', 'Russell Chowk', 'Napier Town',
    'Sadar Bazaar', 'Madan Mahal', 'Wright Town', 'Gwarighat',
    'Adhartal', 'Khamaria', 'Lamhetaghat', 'Gohalpur',
    'Tilwaraghat', 'Panagar', 'Katni Road', 'Bypass Road'
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6">Contact Us</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Get in touch with us for orders, queries, or just to share your sweet experiences
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">{info.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="bg-gray-50 p-8 rounded-lg">
                <div className="flex items-center mb-6">
                  <MessageCircle className="text-orange-500 mr-3" size={28} />
                  <h2 className="text-2xl font-playfair font-bold text-gray-900">Send us a Message</h2>
                </div>

                {isSubmitted && (
                  <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                    Thank you for your message! We'll get back to you within 24 hours.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="form-input"
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="form-label">Phone *</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="form-input"
                        placeholder="+91 9876543210"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="form-input"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="form-label">Subject *</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      className="form-input"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="order-inquiry">Order Inquiry</option>
                      <option value="bulk-order">Bulk Order</option>
                      <option value="custom-order">Custom Order</option>
                      <option value="feedback">Feedback</option>
                      <option value="complaint">Complaint</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Message *</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="form-input"
                      rows="5"
                      placeholder="Tell us how we can help you..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || !formData.name || !formData.phone || !formData.subject || !formData.message}
                    className="w-full btn btn-primary py-3 text-lg"
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send size={20} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div>
                <h3 className="text-xl font-playfair font-bold text-gray-900 mb-4">Find Us</h3>
                <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <MapPin size={48} className="mx-auto mb-2" />
                    <p>Interactive Map</p>
                    <p className="text-sm">123, Gandhi Chowk, Civil Lines, Jabalpur</p>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-orange-50 p-6 rounded-lg">
                <h3 className="text-xl font-playfair font-bold text-gray-900 mb-4">Quick Contact</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone className="text-orange-500 mr-3" size={20} />
                    <div>
                      <p className="font-medium">For Orders</p>
                      <p className="text-sm text-gray-600">+91 9876543210</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MessageCircle className="text-orange-500 mr-3" size={20} />
                    <div>
                      <p className="font-medium">WhatsApp Orders</p>
                      <p className="text-sm text-gray-600">+91 9876543211</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail className="text-orange-500 mr-3" size={20} />
                    <div>
                      <p className="font-medium">Email Orders</p>
                      <p className="text-sm text-gray-600">orders@bikanerjabalpur.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-playfair font-bold text-gray-900 mb-4">Business Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Saturday</span>
                    <span className="font-medium">9:00 AM - 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday</span>
                    <span className="font-medium">10:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Festivals</span>
                    <span className="font-medium">8:00 AM - 10:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Areas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-4">
              Delivery Areas in Jabalpur
            </h2>
            <p className="text-gray-600">We deliver fresh sweets and snacks to these areas</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {deliveryAreas.map((area, index) => (
              <div key={index} className="text-center p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <span className="text-sm font-medium text-gray-700">{area}</span>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">Don't see your area? Contact us for delivery availability</p>
            <button className="btn btn-primary">
              Check Delivery Area
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'What are your delivery charges?',
                answer: 'Free delivery on orders above ₹500. For orders below ₹500, delivery charge is ₹50 within city limits.'
              },
              {
                question: 'Do you accept bulk orders?',
                answer: 'Yes, we accept bulk orders for festivals, weddings, and corporate events. Please contact us 24 hours in advance for bulk orders.'
              },
              {
                question: 'Are your products made fresh daily?',
                answer: 'Yes, all our sweets and snacks are made fresh daily in our hygienic kitchen using traditional recipes and premium ingredients.'
              },
              {
                question: 'Do you offer custom gift packaging?',
                answer: 'Yes, we offer beautiful custom gift boxes and packaging for special occasions. Contact us for custom packaging options.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact