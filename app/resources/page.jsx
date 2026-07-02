'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState('')

  const resources = [
    {
      id: 1,
      title: 'Freight Brokerage Glossary of Terms',
      description: 'A comprehensive glossary of industry terms and definitions for freight professionals.',
      icon: '📖',
      category: 'Reference',
      type: 'Download',
      size: '1.2 MB',
      pages: 15
    },
    {
      id: 2,
      title: 'Carrier Screening Checklist',
      description: 'Essential checklist for qualifying and verifying motor carriers before dispatch.',
      icon: '📋',
      category: 'Checklist',
      type: 'Download',
      size: '850 KB',
      pages: 8
    },
    {
      id: 3,
      title: 'Rate Negotiation Guide for Brokers',
      description: 'Proven strategies and scripts for successful freight rate negotiations.',
      icon: '💰',
      category: 'Guide',
      type: 'Download',
      size: '1.8 MB',
      pages: 22
    },
    {
      id: 4,
      title: 'FMCSA Compliance Checklist',
      description: 'Complete compliance checklist for freight brokers and carriers.',
      icon: '✅',
      category: 'Compliance',
      type: 'Download',
      size: '950 KB',
      pages: 10
    },
    {
      id: 5,
      title: 'Load Planning Best Practices',
      description: 'Optimize your load planning with these time-tested strategies and tips.',
      icon: '📊',
      category: 'Guide',
      type: 'Download',
      size: '1.1 MB',
      pages: 12
    },
    {
      id: 6,
      title: 'Freight Broker Business Plan Template',
      description: 'Ready-to-use business plan template for starting your freight brokerage.',
      icon: '📄',
      category: 'Template',
      type: 'Download',
      size: '1.5 MB',
      pages: 18
    },
    {
      id: 7,
      title: 'Bill of Lading Guide',
      description: 'Everything you need to know about Bills of Lading and proper documentation.',
      icon: '📝',
      category: 'Documentation',
      type: 'Download',
      size: '1.3 MB',
      pages: 14
    },
    {
      id: 8,
      title: 'Freight Claim Handling Process',
      description: 'Step-by-step guide to handling freight claims professionally and efficiently.',
      icon: '⚖️',
      category: 'Claims',
      type: 'Download',
      size: '1.0 MB',
      pages: 11
    }
  ]

  const filteredResources = resources.filter(resource =>
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Resource Library</h1>
        <p className="text-xl text-gray-600 text-center mb-8 max-w-2xl mx-auto">
          Free resources to help you succeed in the freight brokerage industry
        </p>

        {/* Search Bar */}
        <div className="max-w-lg mx-auto mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute left-3 top-3 text-gray-400">
              🔍
            </div>
          </div>
        </div>

        {/* Resource Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredResources.map((resource) => (
            <div key={resource.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-start gap-3">
                <div className="text-3xl">{resource.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg">{resource.title}</h3>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">
                      {resource.type}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{resource.description}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                    <span>📂 {resource.category}</span>
                    <span>📄 {resource.pages} pages</span>
                    <span>💾 {resource.size}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-blue-50 rounded-xl p-8 text-center mt-12">
          <h2 className="text-2xl font-semibold mb-4">Need Help with Your Brokerage?</h2>
          <p className="text-gray-600 mb-6">
            Our team is here to assist with your freight needs
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Contact Us
            </Link>
            <Link
              href="/get-quote"
              className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
