import React from 'react'
import { Award, Users, Clock, Heart } from 'lucide-react'

const About = () => {
  const milestones = [
    { year: '1985', event: 'Bikaner Sweet Shop founded in Jabalpur' },
    { year: '1992', event: 'Expanded to multiple locations in the city' },
    { year: '2005', event: 'Introduced home delivery services' },
    { year: '2015', event: 'Launched online ordering platform' },
    { year: '2020', event: 'Contactless delivery during pandemic' },
    { year: '2024', event: 'Serving 10,000+ happy customers monthly' }
  ]

  const values = [
    {
      icon: <Heart className="w-8 h-8 text-orange-500" />,
      title: 'Made with Love',
      description: 'Every sweet and snack is prepared with care and traditional recipes passed down through generations.'
    },
    {
      icon: <Award className="w-8 h-8 text-orange-500" />,
      title: 'Premium Quality',
      description: 'We use only the finest ingredients - pure ghee, fresh milk, premium nuts, and authentic spices.'
    },
    {
      icon: <Users className="w-8 h-8 text-orange-500" />,
      title: 'Family Tradition',
      description: 'A family business rooted in traditional Indian sweet-making techniques and authentic flavors.'
    },
    {
      icon: <Clock className="w-8 h-8 text-orange-500" />,
      title: 'Fresh Daily',
      description: 'All our products are made fresh daily in our hygienic kitchen with no artificial preservatives.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6">Our Story</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            For over 35 years, Bikaner has been Jabalpur's trusted destination for authentic, 
            premium quality traditional sweets and snacks.
          </p>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-6">
                  A Legacy of Sweet Traditions
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Founded in 1985 by Mr. Rajesh Agarwal, Bikaner Sweet Shop began as a small venture 
                    with a big dream - to bring the authentic taste of traditional Indian sweets to 
                    the people of Jabalpur, Madhya Pradesh.
                  </p>
                  <p>
                    What started as a single outlet in Gandhi Chowk has now grown into one of Jabalpur's 
                    most beloved sweet shops, known for its unwavering commitment to quality, authenticity, 
                    and customer satisfaction.
                  </p>
                  <p>
                    Our journey has been fueled by the love and trust of thousands of customers who have 
                    made us a part of their celebrations, festivals, and everyday moments of joy.
                  </p>
                </div>
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=400&fit=crop"
                  alt="Traditional sweet making"
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide us in everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Key milestones in our journey of serving Jabalpur with love
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-orange-200"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center mb-8 ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <div className={`bg-white p-6 rounded-lg shadow-md ${
                      index % 2 === 0 ? 'text-right' : 'text-left'
                    }`}>
                      <div className="text-2xl font-bold text-orange-600 mb-2">{milestone.year}</div>
                      <p className="text-gray-700">{milestone.event}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full border-4 border-white shadow-md"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate people behind Bikaner's success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Rajesh Agarwal</h3>
              <p className="text-orange-600 font-medium mb-2">Founder & Owner</p>
              <p className="text-sm text-gray-600">
                Started Bikaner with a vision to serve authentic sweets to Jabalpur. 
                Over 35 years of experience in traditional sweet making.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sunita Agarwal</h3>
              <p className="text-orange-600 font-medium mb-2">Co-Owner & Quality Head</p>
              <p className="text-sm text-gray-600">
                Ensures every product meets our high quality standards. 
                Expert in traditional recipes and quality control.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Amit Agarwal</h3>
              <p className="text-orange-600 font-medium mb-2">Operations Manager</p>
              <p className="text-sm text-gray-600">
                Next generation leader managing operations and customer service. 
                Bringing modern efficiency to traditional business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Awards & Recognition
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <Award className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Best Sweet Shop</h3>
              <p className="text-sm text-gray-600">Jabalpur Times Award 2020</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <Award className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Customer Choice Award</h3>
              <p className="text-sm text-gray-600">MP Food Excellence 2019</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <Award className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quality Excellence</h3>
              <p className="text-sm text-gray-600">Food Safety Certificate 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
            Taste the Tradition
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience the authentic flavors that have made us Jabalpur's favorite for over 35 years
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/products" className="btn bg-white text-orange-600 hover:bg-orange-50 px-8 py-3 text-lg font-semibold">
              Shop Now
            </a>
            <a href="/contact" className="btn btn-secondary border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 text-lg font-semibold">
              Visit Our Store
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About