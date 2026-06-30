export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">About Top Transport Brokers</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-600 mb-8 text-center">
            Your trusted partner in freight and logistics since 2020
          </p>

          {/* Our Story */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
            <p className="text-gray-700 mb-4">
              Top Transport Brokers was founded with a simple mission: to connect shippers with 
              reliable carriers while providing transparent, efficient, and cost-effective logistics 
              solutions. We understand that in the freight industry, trust and reliability are everything.
            </p>
            <p className="text-gray-700">
              With years of experience in the transportation industry, our team has built a network 
              of trusted carriers across the United States. We leverage technology and industry 
              expertise to ensure your freight moves smoothly from origin to destination.
            </p>
          </div>

          {/* Our Mission */}
          <div className="bg-blue-50 rounded-lg p-8 mb-8 border-l-4 border-blue-600">
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700">
              To simplify freight logistics by providing exceptional service, competitive rates, 
              and reliable transportation solutions. We strive to be the bridge that connects 
              shippers and carriers in a way that benefits all parties.
            </p>
          </div>

          {/* Why Choose Us */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-center">Why Choose Top Transport Brokers?</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-3xl mb-3">🚛</div>
                <h3 className="text-xl font-semibold mb-2">Extensive Carrier Network</h3>
                <p className="text-gray-600">
                  Access to a nationwide network of vetted, reliable carriers with various 
                  equipment types to handle any shipment.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-3xl mb-3">💰</div>
                <h3 className="text-xl font-semibold mb-2">Competitive Rates</h3>
                <p className="text-gray-600">
                  We leverage our relationships and volume to secure the best rates for our 
                  customers without compromising on service quality.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-3xl mb-3">⚡</div>
                <h3 className="text-xl font-semibold mb-2">Real-Time Tracking</h3>
                <p className="text-gray-600">
                  Stay informed with real-time shipment tracking and proactive communication 
                  throughout the entire shipping process.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-3xl mb-3">🤝</div>
                <h3 className="text-xl font-semibold mb-2">Dedicated Support</h3>
                <p className="text-gray-600">
                  Our experienced team is available 24/7 to assist with any questions or 
                  concerns, ensuring peace of mind.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-blue-900 text-white rounded-lg p-6 text-center">
              <div className="text-3xl font-bold">500+</div>
              <div className="text-sm">Carriers</div>
            </div>
            <div className="bg-blue-900 text-white rounded-lg p-6 text-center">
              <div className="text-3xl font-bold">10K+</div>
              <div className="text-sm">Loads Delivered</div>
            </div>
            <div className="bg-blue-900 text-white rounded-lg p-6 text-center">
              <div className="text-3xl font-bold">98%</div>
              <div className="text-sm">On-Time Delivery</div>
            </div>
            <div className="bg-blue-900 text-white rounded-lg p-6 text-center">
              <div className="text-3xl font-bold">50+</div>
              <div className="text-sm">States Covered</div>
            </div>
          </div>

          {/* Our Team */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-semibold mb-4 text-center">Our Leadership Team</h2>
            <p className="text-gray-600 text-center mb-6">
              Industry experts dedicated to your logistics success
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center text-3xl">
                  👤
                </div>
                <h3 className="font-semibold">John Smith</h3>
                <p className="text-sm text-gray-600">CEO & Founder</p>
                <p className="text-xs text-gray-500">20+ years in logistics</p>
              </div>

              <div className="text-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center text-3xl">
                  👤
                </div>
                <h3 className="font-semibold">Sarah Johnson</h3>
                <p className="text-sm text-gray-600">Operations Director</p>
                <p className="text-xs text-gray-500">15+ years in freight</p>
              </div>

              <div className="text-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center text-3xl">
                  👤
                </div>
                <h3 className="font-semibold">Mike Rodriguez</h3>
                <p className="text-sm text-gray-600">Carrier Relations</p>
                <p className="text-xs text-gray-500">12+ years in transportation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
