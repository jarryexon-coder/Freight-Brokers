import Link from 'next/link'

export default function WhyChooseUs() {
  const features = [
    {
      icon: '🚛',
      title: 'Extensive Carrier Network',
      description: 'Access to thousands of vetted carriers across all 50 states with various equipment types',
    },
    {
      icon: '💰',
      title: 'Competitive Rates',
      description: 'We leverage our volume and relationships to secure the best rates for your shipments',
    },
    {
      icon: '⚡',
      title: 'Real-Time Tracking',
      description: 'Stay informed with proactive tracking and communication throughout your shipment',
    },
    {
      icon: '📞',
      title: '24/7 Dedicated Support',
      description: 'Our team is always available to assist with questions, concerns, or emergency situations',
    },
    {
      icon: '📋',
      title: 'Transparent Pricing',
      description: 'No hidden fees or surprise charges. Everything is clearly outlined before you book',
    },
    {
      icon: '🔒',
      title: 'Verified Carriers',
      description: 'Every carrier in our network is screened for safety, insurance, and compliance',
    }
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Why Choose Surehaul Freight?</h1>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Discover what sets us apart as your trusted logistics partner
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition transform hover:scale-[1.02]">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="bg-blue-900 text-white rounded-xl p-6 text-center">
            <div className="text-4xl font-bold">500+</div>
            <div className="text-sm text-blue-200">Trusted Carriers</div>
          </div>
          <div className="bg-blue-900 text-white rounded-xl p-6 text-center">
            <div className="text-4xl font-bold">98%</div>
            <div className="text-sm text-blue-200">On-Time Delivery</div>
          </div>
          <div className="bg-blue-900 text-white rounded-xl p-6 text-center">
            <div className="text-4xl font-bold">50+</div>
            <div className="text-sm text-blue-200">States Covered</div>
          </div>
          <div className="bg-blue-900 text-white rounded-xl p-6 text-center">
            <div className="text-4xl font-bold">24/7</div>
            <div className="text-sm text-blue-200">Support Available</div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Our Process</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600 mx-auto mb-3">1</div>
              <h3 className="font-semibold mb-1">Get a Quote</h3>
              <p className="text-sm text-gray-600">Submit your shipment details</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600 mx-auto mb-3">2</div>
              <h3 className="font-semibold mb-1">Book Your Load</h3>
              <p className="text-sm text-gray-600">We secure the best rate</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600 mx-auto mb-3">3</div>
              <h3 className="font-semibold mb-1">Track Your Freight</h3>
              <p className="text-sm text-gray-600">Real-time updates</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600 mx-auto mb-3">4</div>
              <h3 className="font-semibold mb-1">Delivery Complete</h3>
              <p className="text-sm text-gray-600">Confirmation and follow-up</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="mb-6 text-blue-100">Experience the Surehaul Freight difference today</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/get-quote" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
              Get a Free Quote
            </Link>
            <Link href="/contact" className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
