import Link from 'next/link'

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              Surehaul Freight
            </h1>
            <p className="text-xl md:text-2xl mb-2 font-light">
              Your Trusted Partner in Freight & Logistics
            </p>
            <p className="text-lg md:text-xl text-blue-200 mb-8">
              Connecting shippers with reliable carriers across the United States
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/get-quote" 
                className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition transform hover:scale-105"
              >
                Get a Free Quote
              </Link>
              <Link 
                href="/carrier-onboarding" 
                className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition transform hover:scale-105"
              >
                Become a Carrier
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Your Logistics Partner</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition text-center border border-gray-100">
              <div className="text-5xl mb-4">🚛</div>
              <h3 className="text-xl font-semibold mb-2">Get a Quote</h3>
              <p className="text-gray-600 mb-4">Fast and competitive freight quotes</p>
              <Link href="/get-quote" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Get Started
              </Link>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition text-center border border-gray-100">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="text-xl font-semibold mb-2">Become a Carrier</h3>
              <p className="text-gray-600 mb-4">Join our trusted carrier network</p>
              <Link href="/carrier-onboarding" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Apply Now
              </Link>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition text-center border border-gray-100">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-xl font-semibold mb-2">Broker Training</h3>
              <p className="text-gray-600 mb-4">Launch your freight brokerage career</p>
              <Link href="/broker-training" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
