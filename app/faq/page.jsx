export default function FAQ() {
  const faqs = [
    {
      category: 'General Questions',
      questions: [
        {
          q: 'What is a freight broker?',
          a: 'A freight broker acts as a intermediary between shippers who need to transport goods and carriers who have the equipment to haul them. We handle all the logistics, negotiation, and coordination to ensure your freight moves efficiently and cost-effectively.'
        },
        {
          q: 'How does Surehaul Freight differ from other brokers?',
          a: 'At Surehaul Freight, we combine industry expertise with personalized service. We\'re committed to transparency, competitive rates, and building long-term relationships with both our shippers and carriers. Our team is available 24/7 to ensure your freight moves smoothly.'
        },
        {
          q: 'What areas do you serve?',
          a: 'We provide freight brokerage services across the United States, with a strong network of carriers covering all 50 states. We specialize in both regional and long-haul transportation.'
        }
      ]
    },
    {
      category: 'For Shippers',
      questions: [
        {
          q: 'How do I get a quote?',
          a: 'You can get a free quote by visiting our "Get a Quote" page and filling out the form with your shipment details. Our team will provide you with a competitive rate within 24 hours.'
        },
        {
          q: 'What information do I need to get a quote?',
          a: 'Please provide: origin and destination addresses, estimated weight, commodity type, pickup date, and any special requirements (like refrigeration or oversized loads).'
        },
        {
          q: 'How are freight rates determined?',
          a: 'Rates are determined by several factors including distance, weight, commodity type, equipment needed, current market conditions, and fuel costs. We provide transparent pricing with no hidden fees.'
        },
        {
          q: 'Do you handle LTL (Less Than Truckload) shipments?',
          a: 'Yes! We work with LTL carriers to consolidate your smaller shipments, making them more cost-effective. We can handle shipments from 100 to 10,000 pounds.'
        },
        {
          q: 'What types of freight do you handle?',
          a: 'We handle all types of general freight including dry van, refrigerated, flatbed, oversized, and specialized loads. If you have unique requirements, we can accommodate them.'
        }
      ]
    },
    {
      category: 'For Carriers',
      questions: [
        {
          q: 'How do I become a carrier for Surehaul Freight?',
          a: 'Visit our "Become a Carrier" page and complete the application form. You\'ll need to provide your MC/DOT authority, insurance certificates, and W-9 form.'
        },
        {
          q: 'What are the carrier requirements?',
          a: 'Carriers must have active MC/DOT authority, $1M cargo insurance (or as required), valid insurance certificates, and a satisfactory safety rating. We also require a W-9 form and signed carrier agreement.'
        },
        {
          q: 'How quickly do you pay carriers?',
          a: 'We offer quick pay options with settlement within 7-14 days. Standard payment terms are 30 days from invoice receipt.'
        },
        {
          q: 'What equipment types do you work with?',
          a: 'We work with all equipment types including dry vans, reefers, flatbeds, step decks, drop decks, RGNs, and specialized equipment.'
        }
      ]
    },
    {
      category: 'Shipping Process',
      questions: [
        {
          q: 'How does the shipping process work?',
          a: '1. You request a quote with your shipment details\n2. We provide a competitive rate\n3. You book the shipment\n4. We find the best carrier for your load\n5. We track your shipment from pickup to delivery\n6. You receive confirmation upon successful delivery'
        },
        {
          q: 'Do you provide tracking information?',
          a: 'Yes! We provide real-time tracking updates throughout the shipping process. We also require daily check calls from carriers to ensure your freight is on schedule.'
        },
        {
          q: 'What happens if there\'s a delay?',
          a: 'We proactively communicate any delays to you immediately. Our team works to resolve issues quickly and keep you informed every step of the way.'
        },
        {
          q: 'What documents are required for shipping?',
          a: 'Key documents include: Bill of Lading, Freight Bill, Delivery Receipt, and any specialized documents depending on your freight type (HAZMAT, oversize permits, etc.)'
        }
      ]
    },
    {
      category: 'Pricing & Payment',
      questions: [
        {
          q: 'What payment methods do you accept?',
          a: 'We accept ACH transfers, wire transfers, credit cards, and checks. We offer flexible payment terms based on your creditworthiness.'
        },
        {
          q: 'Are there any hidden fees?',
          a: 'No. We provide transparent pricing with all charges clearly outlined in your quote. Additional charges (like lumper fees or stop-offs) will be communicated and approved in advance.'
        },
        {
          q: 'Do you offer volume discounts?',
          a: 'Yes! We offer competitive pricing for shippers with consistent volume. Contact us to discuss your shipping needs for customized rates.'
        }
      ]
    }
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Frequently Asked Questions</h1>
        <p className="text-lg text-gray-600 text-center mb-12">
          Find answers to common questions about Surehaul Freight services
        </p>

        {faqs.map((category, idx) => (
          <div key={idx} className="mb-10">
            <h2 className="text-2xl font-semibold mb-4 text-blue-800">
              {category.category}
            </h2>
            <div className="space-y-4">
              {category.questions.map((faq, qIdx) => (
                <div key={qIdx} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <details className="group">
                    <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition">
                      <h3 className="font-semibold text-lg pr-4">{faq.q}</h3>
                      <span className="text-blue-600 group-open:rotate-180 transition-transform">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </summary>
                    <div className="p-4 pt-0 text-gray-700 border-t">
                      {faq.a.split('\n').map((line, i) => (
                        <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
                      ))}
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Still Have Questions */}
        <div className="bg-blue-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Still Have Questions?</h2>
          <p className="text-gray-600 mb-6">
            Contact our team and we'll be happy to help
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Contact Us
            </a>
            <a
              href="tel:6577679328"
              className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Call (657) 767-9328
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
