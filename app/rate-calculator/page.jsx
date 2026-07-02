'use client'
import { useState } from 'react'

export default function RateCalculator() {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    weight: '',
    trailerType: 'dry_van',
    distance: '',
    stops: '0'
  })
  const [estimatedRate, setEstimatedRate] = useState(null)

  const trailerRates = {
    dry_van: { base: 1.75, label: 'Dry Van' },
    reefer: { base: 2.10, label: 'Refrigerated' },
    flatbed: { base: 1.95, label: 'Flatbed' },
    stepdeck: { base: 2.15, label: 'Step Deck' },
    specialized: { base: 2.50, label: 'Specialized' }
  }

  const calculateRate = (e) => {
    e.preventDefault()
    const distance = parseInt(formData.distance)
    const weight = parseInt(formData.weight)
    const stops = parseInt(formData.stops)
    const baseRate = trailerRates[formData.trailerType].base

    if (distance > 0 && weight > 0) {
      let rate = baseRate * distance
      // Weight adjustment
      if (weight > 40000) rate *= 1.15
      else if (weight > 30000) rate *= 1.05
      else if (weight < 10000) rate *= 0.85
      // Stop adjustment
      rate += stops * 75
      // Fuel surcharge (approximate)
      const fuelSurcharge = rate * 0.12
      const totalRate = rate + fuelSurcharge
      setEstimatedRate(Math.round(totalRate))
    }
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Freight Rate Calculator</h1>
        <p className="text-lg text-gray-600 text-center mb-12">
          Get an estimated freight rate for your shipment
        </p>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={calculateRate} className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Origin (City, State) *</label>
              <input
                type="text"
                placeholder="e.g., Los Angeles, CA"
                value={formData.origin}
                onChange={(e) => setFormData({...formData, origin: e.target.value})}
                required
                className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Destination (City, State) *</label>
              <input
                type="text"
                placeholder="e.g., New York, NY"
                value={formData.destination}
                onChange={(e) => setFormData({...formData, destination: e.target.value})}
                required
                className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Estimated Distance (miles) *</label>
              <input
                type="number"
                placeholder="e.g., 1000"
                value={formData.distance}
                onChange={(e) => setFormData({...formData, distance: e.target.value})}
                required
                className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Estimated Weight (lbs) *</label>
              <input
                type="number"
                placeholder="e.g., 20000"
                value={formData.weight}
                onChange={(e) => setFormData({...formData, weight: e.target.value})}
                required
                className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Trailer Type *</label>
              <select
                value={formData.trailerType}
                onChange={(e) => setFormData({...formData, trailerType: e.target.value})}
                className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
              >
                {Object.entries(trailerRates).map(([key, value]) => (
                  <option key={key} value={key}>{value.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Number of Stops</label>
              <select
                value={formData.stops}
                onChange={(e) => setFormData({...formData, stops: e.target.value})}
                className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
              >
                {[0,1,2,3,4,5].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'stop' : 'stops'}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Calculate Rate
              </button>
            </div>
          </form>

          {estimatedRate && (
            <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">Estimated Freight Rate</h3>
              <div className="text-4xl font-bold text-blue-600">${estimatedRate.toLocaleString()}</div>
              <p className="text-sm text-gray-600 mt-2">
                * This is an estimate. Final rates may vary based on market conditions and specific requirements.
              </p>
              <div className="mt-4">
                <a
                  href="/get-quote"
                  className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Get Official Quote
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
