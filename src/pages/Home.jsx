import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, Truck, Shield, Clock, Gift } from 'lucide-react'
import { categories, featuredProducts } from '../data/products'
import ProductCard from '../components/ProductCard'

const Home = () => {
  const features = [
    {
      icon: <Truck className="w-8 h-8 text-orange-500" />,
      title: "Free Delivery",
      description: "Free delivery on orders above ₹500 in Jabalpur"
    },
    {
      icon: <Shield className="w-8 h-8 text-orange-500" />,
      title: "Pure & Fresh",
      description: "Made with premium ingredients, no artificial colors"
    },
    {
      icon: <Clock className="w-8 h-8 text-orange-500" />,
      title: "Quick Service",
      description: "Same day delivery available for urgent orders"
    },
    {
      icon: <Gift className="w-8 h-8 text-orange-500" />,
      title: "Gift Packaging",
      description: "Beautiful gift boxes for special occasions"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6 leading-tight">
              Welcome to <span className="text-yellow-300">Bikaner</span>
            </h1>
            <h2 className="text-xl md:text-2xl mb-8 text-orange-100">
              Premium Sweets & Snacks in Jabalpur
            </h2>
            <p className="text-lg md:text-xl mb-10 text-white/90 max-w-2xl mx-auto">
              Experience the authentic taste of traditional Indian sweets made with love and the finest ingredients. 
              Serving Jabalpur with premium quality mithai since 1985.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/products" 
                className="btn btn-primary bg-white text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg font-semibold"
              >
                Shop Now <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link 
                to="/products/gift-boxes" 
                className="btn btn-secondary border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 text-lg font-semibold"
              >
                Gift Boxes <Gift className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Our Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our wide range of traditional sweets, crispy snacks, and premium dry fruits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.id}
                to={`/products/${category.id}`}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-orange-100 to-red-100 p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <span className="text-orange-600 font-medium group-hover:text-orange-700">
                    Explore <ArrowRight className="inline ml-1" size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Bestsellers
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our most loved products that customers keep coming back for
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/products" className="btn btn-primary">
              View All Products <ArrowRight className="ml-2" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                location: "Civil Lines, Jabalpur",
                rating: 5,
                comment: "The best sweets in Jabalpur! Their kaju katli is absolutely divine. Fresh quality and amazing taste every time."
              },
              {
                name: "Rajesh Kumar",
                location: "Vijay Nagar, Jabalpur",
                rating: 5,
                comment: "Ordered sweets for Diwali and everyone loved them. Quick delivery and beautiful packaging. Highly recommended!"
              },
              {
                name: "Sunita Agarwal",
                location: "Russell Chowk, Jabalpur",
                rating: 5,
                comment: "Been buying from Bikaner for years. Consistent quality and taste. Their bhujia is the best in the city!"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.comment}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
            Ready to Order?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience the authentic taste of premium sweets and snacks delivered fresh to your doorstep in Jabalpur
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="btn bg-white text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg font-semibold">
              Start Shopping
            </Link>
            <Link to="/contact" className="btn btn-secondary border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 text-lg font-semibold">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home