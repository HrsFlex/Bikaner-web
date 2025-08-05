import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin, Clock } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <div>
                <h2 className="text-xl font-playfair font-bold">Bikaner</h2>
                <p className="text-sm text-gray-400">Premium Sweets</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Serving Jabalpur with authentic, premium quality traditional sweets and snacks since 1985. 
              Made with love and the finest ingredients.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-orange-500 transition-colors">Home</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-orange-500 transition-colors">All Products</Link></li>
              <li><Link to="/products/sweets" className="text-gray-300 hover:text-orange-500 transition-colors">Traditional Sweets</Link></li>
              <li><Link to="/products/snacks" className="text-gray-300 hover:text-orange-500 transition-colors">Namkeen & Snacks</Link></li>
              <li><Link to="/products/gift-boxes" className="text-gray-300 hover:text-orange-500 transition-colors">Gift Boxes</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-orange-500 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-orange-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><Link to="/products/sweets" className="text-gray-300 hover:text-orange-500 transition-colors">Traditional Sweets</Link></li>
              <li><Link to="/products/snacks" className="text-gray-300 hover:text-orange-500 transition-colors">Namkeen & Snacks</Link></li>
              <li><Link to="/products/dry-fruits" className="text-gray-300 hover:text-orange-500 transition-colors">Dry Fruits & Nuts</Link></li>
              <li><Link to="/products/festival-special" className="text-gray-300 hover:text-orange-500 transition-colors">Festival Specials</Link></li>
              <li><Link to="/products/gift-boxes" className="text-gray-300 hover:text-orange-500 transition-colors">Gift Boxes</Link></li>
              <li><Link to="/products/beverages" className="text-gray-300 hover:text-orange-500 transition-colors">Traditional Beverages</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="text-orange-500 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-gray-300">123, Gandhi Chowk,</p>
                  <p className="text-gray-300">Civil Lines, Jabalpur,</p>
                  <p className="text-gray-300">Madhya Pradesh - 482001</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-orange-500 flex-shrink-0" size={18} />
                <div>
                  <p className="text-gray-300">+91 9876543210</p>
                  <p className="text-gray-300">+91 9876543211</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-orange-500 flex-shrink-0" size={18} />
                <p className="text-gray-300">info@bikanerjabalpur.com</p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="text-orange-500 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-gray-300">Mon - Sat: 9:00 AM - 9:00 PM</p>
                  <p className="text-gray-300">Sunday: 10:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Areas */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <h3 className="text-lg font-semibold mb-4">Delivery Areas in Jabalpur</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 text-sm text-gray-400">
            <span>Civil Lines</span>
            <span>Vijay Nagar</span>
            <span>Russell Chowk</span>
            <span>Napier Town</span>
            <span>Sadar Bazaar</span>
            <span>Madan Mahal</span>
            <span>Wright Town</span>
            <span>Gwarighat</span>
            <span>Adhartal</span>
            <span>Khamaria</span>
            <span>Lamhetaghat</span>
            <span>Gohalpur</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Bikaner Sweet Shop, Jabalpur. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm">
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Return Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer