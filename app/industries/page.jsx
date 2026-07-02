import Link from 'next/link'

export default function Industries() {
  const industries = [
    {
      icon: '🏗️',
      title: 'Construction',
      description: 'Heavy equipment, building materials, and construction supplies transport.',
      services: ['Flatbed', 'Step Deck', 'Oversized Loads', 'Heavy Haul']
    },
    {
      icon: '🍎',
      title: 'Food & Beverage',
      description: 'Temperature-controlled shipping for perishable goods and beverages.',
      services: ['Refrigerated', 'Dry Van', 'Expedited', 'Warehousing']
    },
    {
      icon: '⚕️',
      title: 'Healthcare',
      description: 'Time-sensitive and temperature-critical medical supply transport.',
      services: ['Refrigerated', 'Expedited', 'Temperature Monitoring', 'Priority Handling']
    },
    {
      icon: '🛒',
      title: 'Retail',
      description: 'Distribution and fulfillment for retail and e-commerce businesses.',
      services: ['FTL', 'LTL', 'Warehousing', 'Distribution']
    },
    {
      icon: '🚗',
      title: 'Automotive',
      description: 'Specialized transport for vehicles, parts, and automotive components.',
      services: ['Automobile Transport', 'Flatbed', 'Enclosed Transport', 'Parts Distribution']
    },
    {
      icon: '🏭',
      title: 'Manufacturing',
      description: 'Raw materials and finished goods transport for manufacturers.',
      services: ['FTL', 'Flatbed', 'LTL', 'Just-in-Time Delivery']
    },
    {
      icon: '🛢️',
      title: 'Oil & Gas',
      description: 'Equipment and materials transport for the energy sector.',
      services: ['Heavy Haul', 'Oversized Loads', 'Specialized Equipment', 'Permits']
    },
    {
      icon: '📦',
      title: 'E-commerce',
      description: 'Fast, reliable shipping for online retailers and fulfillment centers.',
      services: ['Expedited', 'LTL', 'FTL', 'Warehousing']
    }
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Industries We Serve</h1>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Specialized freight solutions for diverse industries across the United States
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {industries.map((industry, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition hover:scale-[1.02]">
              <div className="flex items-start gap-4">
                <div className="text-4xl">{industry.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{industry.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{industry.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {industry.services.map((service, sIdx) => (
                      <span key={sIdx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-900 text-white rounded-xl p-8 text-center mt-12">
          <h2 className="text-2xl font-bold mb-4">Ready to Ship?</h2>
          <p className="mb-6 text-blue-100">No matter your industry, we have the solution</p>
          <Link href="/get-quote" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition inline-block">
            Get a Quote
          </Link>
        </div>
      </div>
    </div>
  )
}
