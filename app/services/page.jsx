import Link from 'next/link'

export default function Services() {
  const services = [
    {
      id: 1,
      icon: '🚛',
      title: 'Full Truckload (FTL)',
      description: 'Dedicated trucks for your shipments, ensuring direct delivery with no stops or transfers.',
      features: [
        'Dedicated equipment',
        'Direct delivery',
        'Volume discounts available',
        'Nationwide coverage'
      ]
    },
    {
      id: 2,
      icon: '📦',
      title: 'Less Than Truckload (LTL)',
      description: 'Cost-effective solution for smaller shipments that don\'t require a full truck.',
      features: [
        'Consolidated shipping',
        'Cost-effective rates',
        'Flexible scheduling',
        'Real-time tracking'
      ]
    },
    {
      id: 3,
      icon: '🌡️',
      title: 'Refrigerated (Reefer)',
      description: 'Temperature-controlled shipping for perishable goods, food products, and pharmaceuticals.',
      features: [
        'Temperature monitoring',
        'Fresh and frozen options',
        'FDA compliant',
        '24/7 temperature alerts'
      ]
    },
    {
      id: 4,
      icon: '🔧',
      title: 'Flatbed & Specialized',
      description: 'Expert handling of oversized, heavy, and specialized freight that requires extra care.',
      features: [
        'Oversized load permits',
        'Heavy haul expertise',
        'Secure tie-downs',
        'Project cargo management'
      ]
    },
    {
      id: 5,
      icon: '🚚',
      title: 'Expedited Shipping',
      description: 'Time-critical shipments that need to arrive quickly with priority handling.',
      features: [
        'Priority scheduling',
        'Direct routes',
        'Dedicated support',
        '24/7 availability'
      ]
    },
    {
      id: 6,
      icon: '📋',
      title: 'Freight Management',
      description: 'Comprehensive logistics solutions including route optimization and cost analysis.',
      features: [
        'Route optimization',
        'Cost analysis',
        'Carrier selection',
        'Performance reporting'
      ]
    }
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Our Services</h1>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Comprehensive freight and logistics solutions tailored to your shipping needs
        </p>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300 hover:scale-105">
              <div className="p-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <svg className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Industry Coverage */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-center">Industries We Serve</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded hover:bg-blue-50 transition">
              <div className="text-2xl mb-2">🏗️</div>
              <p className="font-medium">Construction</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded hover:bg-blue-50 transition">
              <div className="text-2xl mb-2">🍎</div>
              <p className="font-medium">Food & Beverage</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded hover:bg-blue-50 transition">
              <div className="text-2xl mb-2">⚕️</div>
              <p className="font-medium">Healthcare</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded hover:bg-blue-50 transition">
              <div className="text-2xl mb-2">🛒</div>
              <p className="font-medium">Retail</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded hover:bg-blue-50 transition">
              <div className="text-2xl mb-2">🚗</div>
              <p className="font-medium">Automotive</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded hover:bg-blue-50 transition">
              <div className="text-2xl mb-2">🏭</div>
              <p className="font-medium">Manufacturing</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded hover:bg-blue-50 transition">
              <div className="text-2xl mb-2">🛢️</div>
              <p className="font-medium">Oil & Gas</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded hover:bg-blue-50 transition">
              <div className="text-2xl mb-2">📦</div>
              <p className="font-medium">E-commerce</p>
            </div>
          </div>
        </div>

        {/* Why Work With Us */}
        <div className="bg-blue-900 text-white rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">Why Work With Surehaul Freight?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">⭐</div>
              <h3 className="font-semibold mb-2">Quality Service</h3>
              <p className="text-blue-100 text-sm">
                Committed to excellence in every shipment
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">💰</div>
              <h3 className="font-semibold mb-2">Competitive Pricing</h3>
              <p className="text-blue-100 text-sm">
                Best rates without compromising quality
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🤝</div>
              <h3 className="font-semibold mb-2">Reliable Network</h3>
              <p className="text-blue-100 text-sm">
                Trusted carriers with proven track records
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to Ship?</h2>
          <p className="text-gray-600 mb-6">
            Get a free quote today and experience the difference
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/get-quote" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition transform hover:scale-105"
            >
              Get a Quote
            </Link>
            <Link 
              href="/contact" 
              className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
