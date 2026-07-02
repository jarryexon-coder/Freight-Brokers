'use client'
import { useState } from 'react'

export default function Testimonials() {
  const [filter, setFilter] = useState('all')

  const testimonials = [
    {
      id: 1,
      name: 'John D.',
      company: 'Midwest Manufacturing',
      role: 'Logistics Manager',
      category: 'shipper',
      image: '👤',
      text: 'Surehaul Freight has been an absolute game-changer for our shipping operations. Their team is professional, responsive, and consistently delivers on their promises. We\'ve reduced our shipping costs by 15% while improving our on-time delivery rate to 98%.',
      rating: 5,
      date: '2024-12-15'
    },
    {
      id: 2,
      name: 'Sarah M.',
      company: 'ABC Distribution',
      role: 'Operations Director',
      category: 'shipper',
      image: '👩',
      text: 'Working with Surehaul Freight has simplified our logistics significantly. They handle everything from rate negotiation to tracking, allowing us to focus on our core business. Their communication is outstanding.',
      rating: 5,
      date: '2024-11-20'
    },
    {
      id: 3,
      name: 'Mike R.',
      company: 'Coastal Transport',
      role: 'Owner-Operator',
      category: 'carrier',
      image: '👨',
      text: 'As an owner-operator, finding reliable brokers is crucial. Surehaul Freight pays on time, communicates clearly, and provides consistent freight. I\'ve been working with them for over a year now.',
      rating: 5,
      date: '2024-12-01'
    },
    {
      id: 4,
      name: 'Lisa K.',
      company: 'Produce Express',
      role: 'Shipping Coordinator',
      category: 'shipper',
      image: '👩',
      text: 'Shipping fresh produce requires precision and reliability. Surehaul Freight has never let us down. Their refrigerated transport services are top-notch, and their team is always available when we need them.',
      rating: 4,
      date: '2024-11-10'
    },
    {
      id: 5,
      name: 'Tom S.',
      company: 'National Trucking Inc.',
      role: 'Fleet Manager',
      category: 'carrier',
      image: '👨',
      text: 'We appreciate working with a broker that understands the challenges carriers face. Surehaul Freight respects our drivers\' time, provides clear dispatch information, and ensures prompt payment.',
      rating: 5,
      date: '2024-12-05'
    },
    {
      id: 6,
      name: 'Jennifer W.',
      company: 'Apex Construction',
      role: 'Project Manager',
      category: 'shipper',
      image: '👩',
      text: 'Oversized loads require special handling, and Surehaul Freight has the expertise to manage complex shipments. They coordinate permits, escorts, and specialized equipment seamlessly.',
      rating: 5,
      date: '2024-11-25'
    }
  ]

  const filteredTestimonials = filter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.category === filter)

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Testimonials</h1>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          What our clients and carriers say about working with Surehaul Freight
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              filter === 'all' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All Reviews
          </button>
          <button
            onClick={() => setFilter('shipper')}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              filter === 'shipper' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Shippers
          </button>
          <button
            onClick={() => setFilter('carrier')}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              filter === 'carrier' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Carriers
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-sm text-blue-600 font-medium">{testimonial.company}</p>
                </div>
              </div>
              
              {/* Rating Stars */}
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`text-2xl ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                    ★
                  </span>
                ))}
              </div>

              <p className="text-gray-700 mb-3 italic">"{testimonial.text}"</p>
              
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="bg-gray-100 px-2 py-1 rounded">
                  {testimonial.category === 'shipper' ? '📦 Shipper' : '🚛 Carrier'}
                </span>
                <span>{new Date(testimonial.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Average Rating */}
        <div className="mt-12 bg-blue-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Average Rating</h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-5xl font-bold text-blue-600">4.8</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-3xl text-yellow-400">★</span>
              ))}
            </div>
            <span className="text-gray-600">(12 reviews)</span>
          </div>
          <p className="text-gray-600">
            Based on real feedback from our shippers and carriers
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h2 className="text-2xl font-semibold mb-4">Ready to Experience Surehaul Freight?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/get-quote"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Get a Quote
            </a>
            <a
              href="/carrier-onboarding"
              className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Become a Carrier
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
