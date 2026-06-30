'use client'
import Link from 'next/link'

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white">
      <div className="container mx-auto px-4 py-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Top Transport Brokers
          </h1>
          <p className="text-xl md:text-2xl mb-4">
            Your Trusted Partner in Freight & Logistics
          </p>
          <p className="text-lg mb-8 text-blue-100">
            Connecting shippers with reliable carriers across the United States
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/get-quote" 
              className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
            >
              Get a Free Quote
            </Link>
            <Link 
              href="/carrier-onboarding" 
              className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Become a Carrier
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
