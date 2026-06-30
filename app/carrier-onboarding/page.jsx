'use client'
import { useState } from 'react'

export default function CarrierOnboarding() {
  const [formData, setFormData] = useState({
    companyName: '',
    mcNumber: '',
    dotNumber: '',
    contactName: '',
    email: '',
    phone: '',
    yearsInBusiness: '',
    equipmentType: '',
    insuranceFile: null,
    w9File: null,
    authorityFile: null,
    terms: false
  })

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Carrier Application:', formData)
    alert('✅ Application submitted! Our team will review your information within 2-3 business days.')
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Become a Carrier</h1>
        <p className="text-lg text-gray-600 text-center mb-12">
          Join our network of trusted carriers and get access to consistent freight loads
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-8 rounded">
          <p className="text-sm text-blue-800">
            <strong>Requirements:</strong> Minimum 1 year in business, active MC and DOT authority, 
            $1M cargo insurance, and satisfactory safety record.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-8">
          {/* Company Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Company Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">MC Number *</label>
                <input
                  type="text"
                  name="mcNumber"
                  value={formData.mcNumber}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">DOT Number *</label>
                <input
                  type="text"
                  name="dotNumber"
                  value={formData.dotNumber}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Years in Business *</label>
                <input
                  type="number"
                  name="yearsInBusiness"
                  value={formData.yearsInBusiness}
                  onChange={handleChange}
                  required
                  min="1"
                  className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Contact Person *</label>
                <input
                  type="text"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Equipment Type *</label>
                <select
                  name="equipmentType"
                  value={formData.equipmentType}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select equipment type</option>
                  <option value="dry_van">Dry Van</option>
                  <option value="reefer">Refrigerated (Reefer)</option>
                  <option value="flatbed">Flatbed</option>
                  <option value="step_deck">Step Deck</option>
                  <option value="power_only">Power Only</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Document Uploads */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Required Documents</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Insurance Certificate *</label>
                <input
                  type="file"
                  name="insuranceFile"
                  onChange={handleChange}
                  accept=".pdf,.jpg,.png"
                  required
                  className="w-full p-3 border rounded"
                />
                <p className="text-xs text-gray-500 mt-1">PDF, JPG, or PNG (Max 10MB)</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">W-9 Form *</label>
                <input
                  type="file"
                  name="w9File"
                  onChange={handleChange}
                  accept=".pdf,.jpg,.png"
                  required
                  className="w-full p-3 border rounded"
                />
                <p className="text-xs text-gray-500 mt-1">PDF, JPG, or PNG (Max 10MB)</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">MC Authority Certificate *</label>
                <input
                  type="file"
                  name="authorityFile"
                  onChange={handleChange}
                  accept=".pdf,.jpg,.png"
                  required
                  className="w-full p-3 border rounded"
                />
                <p className="text-xs text-gray-500 mt-1">PDF, JPG, or PNG (Max 10MB)</p>
              </div>
            </div>
          </div>

          {/* Terms */}
          <div className="mb-8">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                required
                className="mr-2"
              />
              <span className="text-sm">
                I confirm that all information provided is accurate and I agree to 
                <a href="#" className="text-blue-600 hover:underline"> Terms of Service</a> and 
                <a href="#" className="text-blue-600 hover:underline"> Privacy Policy</a>
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  )
}
