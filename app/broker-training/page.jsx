'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function BrokerTraining() {
  const [activeModule, setActiveModule] = useState('module1')
  const [selectedPdf, setSelectedPdf] = useState(null)

  // Complete training modules with your PDFs
  const modules = [
    {
      id: 'module1',
      title: 'Module 1: Getting Started',
      description: 'Basic requirements and fundamentals of freight brokerage',
      icon: '🚀',
      lessons: [
        {
          title: '1.2 Basic Requirements',
          description: 'Essential tools and equipment needed to start your brokerage',
          file: '1.2 BASIC REQUIREMENTS.pdf',
          pages: 4,
          size: '1.2 MB'
        },
        {
          title: '1.3 Freight Broker Basics',
          description: 'Understanding the fundamentals of freight brokering',
          file: '1.3 FREIGHT BROKER BASICS.pdf',
          pages: 6,
          size: '1.5 MB'
        },
        {
          title: '1.4 Freight Broker vs. Freight Agent',
          description: 'Key differences between brokers and agents',
          file: '1.4 Freight Broker vs. Freight Agent.pdf',
          pages: 9,
          size: '1.8 MB'
        }
      ]
    },
    {
      id: 'module2',
      title: 'Module 2: Regulations & Compliance',
      description: 'Understanding transportation regulations and legal requirements',
      icon: '📋',
      lessons: [
        {
          title: '1.5 Transportation Regulatory Bodies',
          description: 'Overview of regulatory agencies and their roles',
          file: '1.5 Transportation Regulatory Bodies.pdf',
          pages: 7,
          size: '1.3 MB'
        },
        {
          title: '1.6 Code of Federal Regulations',
          description: 'Understanding the CFR and how to navigate it',
          file: '1.6 Code of Federal Regulations .pdf',
          pages: 7,
          size: '1.4 MB'
        },
        {
          title: '1.7 Freight Broker Authority',
          description: 'How to obtain and maintain your broker authority',
          file: '1.7 Freight Broker Authority .pdf',
          pages: 7,
          size: '1.6 MB'
        },
        {
          title: '1.8 Surety Bond vs. Trust Fund',
          description: 'Understanding financial requirements for brokers',
          file: '1.8 Surety Bond vs. Trust Fund .pdf',
          pages: 8,
          size: '1.7 MB'
        },
        {
          title: '1.9 Start-up Expense Assessment',
          description: 'Estimating your startup costs and expenses',
          file: '1.9 Start-up Expense Assessment.pdf',
          pages: 7,
          size: '1.4 MB'
        }
      ]
    },
    {
      id: 'module3',
      title: 'Module 3: Industry Operations',
      description: 'Logistics, shipping documents, and freight operations',
      icon: '🚛',
      lessons: [
        {
          title: '2.1 Transportation Infrastructure',
          description: 'Understanding the transportation network',
          file: '2.1 Transportation Infrastructure .pdf',
          pages: 13,
          size: '2.1 MB'
        },
        {
          title: '2.2 Freight Shipping Documents',
          description: 'Essential documents for freight shipping',
          file: '2.2 Freight Shipping Documents .pdf',
          pages: 9,
          size: '1.8 MB'
        },
        {
          title: '2.3 Less Than Truckload (LTL) Freight',
          description: 'Understanding LTL shipping operations',
          file: '2.3 Less Than Truckload LTL Freight .pdf',
          pages: 10,
          size: '2.0 MB'
        },
        {
          title: '2.4 Third Party Logistics (3PL)',
          description: 'Understanding 3PL brokerage services',
          file: '2.4 Third Party Logistics - 3PL Broker .pdf',
          pages: 6,
          size: '1.5 MB'
        },
        {
          title: '2.5 Freight Rate Classification',
          description: 'How freight rates are classified and calculated',
          file: '2.5 Freight Rate Classification .pdf',
          pages: 4,
          size: '1.2 MB'
        },
        {
          title: '2.6 Freight Mover Tariff',
          description: 'Understanding tariffs and their importance',
          file: '2.6 Freight Mover Tariff .pdf',
          pages: 9,
          size: '1.8 MB'
        }
      ]
    },
    {
      id: 'module4',
      title: 'Module 4: Customer Acquisition & Rates',
      description: 'Finding customers and negotiating freight rates',
      icon: '💰',
      lessons: [
        {
          title: '3.1 Customer Acquisition Tactics',
          description: 'Effective strategies for finding customers',
          file: '3.1 Customer Acquisition Tactics .pdf',
          pages: 14,
          size: '2.2 MB'
        },
        {
          title: '3.2 Freight Shipping Rates',
          description: 'Understanding and calculating shipping rates',
          file: '3.2 Freight Shipping Rates .pdf',
          pages: 7,
          size: '1.6 MB'
        },
        {
          title: '3.3 Motor Carrier Operating Expenses',
          description: 'Understanding carrier costs and expenses',
          file: '3.3 Motor Carrier Operating Expenses .pdf',
          pages: 6,
          size: '1.4 MB'
        },
        {
          title: '3.4 Negotiating Freight Rates',
          description: 'Strategies for successful rate negotiation',
          file: '3.4 Negotiating Freight Rates .pdf',
          pages: 13,
          size: '2.0 MB'
        },
        {
          title: '3.5 Dispatch Procedures',
          description: 'Step-by-step dispatching process',
          file: '3.5 Dispatch Procedures .pdf',
          pages: 19,
          size: '2.5 MB'
        },
        {
          title: '3.6 Fuel Surcharge Rates',
          description: 'Calculating and implementing fuel surcharges',
          file: '3.6 Fuel Surcharge Rates .pdf',
          pages: 5,
          size: '1.3 MB'
        },
        {
          title: '3.7 Factoring Receivables',
          description: 'Understanding invoice factoring for cash flow',
          file: '3.7 Factoring Receivables .pdf',
          pages: 10,
          size: '1.9 MB'
        },
        {
          title: '3.8 Moving Money',
          description: 'Payment systems and money management',
          file: '3.8 Moving Money .pdf',
          pages: 17,
          size: '2.3 MB'
        },
        {
          title: '3.9 Credit Ratings',
          description: 'Understanding and managing credit ratings',
          file: '3.9 Credit Ratings .pdf',
          pages: 8,
          size: '1.7 MB'
        }
      ]
    },
    {
      id: 'module5',
      title: 'Module 5: Specialized Freight',
      description: 'Specialized freight types and handling',
      icon: '📦',
      lessons: [
        {
          title: '4.1 Double Brokering',
          description: 'Understanding the risks and legality of double brokering',
          file: '4.1 Double Brokering .pdf',
          pages: 8,
          size: '1.6 MB'
        },
        {
          title: '4.2 Booking Double Loads',
          description: 'How to identify and book double loads',
          file: '4.2 Booking Double Loads .pdf',
          pages: 9,
          size: '1.8 MB'
        },
        {
          title: '4.3 Lumper - Driver Assist',
          description: 'Understanding lumper services and driver assist',
          file: '4.3 Lumper - Driver Assist .pdf',
          pages: 4,
          size: '1.2 MB'
        },
        {
          title: '4.4 Automobile Transport',
          description: 'Specialized automobile transport operations',
          file: '4.4 Automobile Transport .pdf',
          pages: 11,
          size: '2.0 MB'
        },
        {
          title: '4.5 Hundredweight (CWT)',
          description: 'Understanding hundredweight freight rates',
          file: '4.5 Hundredweight - CWT .pdf',
          pages: 4,
          size: '1.2 MB'
        },
        {
          title: '4.6 Brokering Dump Trucks',
          description: 'Dump truck brokering operations and strategies',
          file: '4.6 Brokering Dump Trucks .pdf',
          pages: 14,
          size: '2.2 MB'
        },
        {
          title: '4.7 Hazardous Materials (HAZMAT)',
          description: 'HAZMAT regulations and handling',
          file: '4.7 Hazardous Materials HAZMAT .pdf',
          pages: 8,
          size: '1.6 MB'
        },
        {
          title: '4.8 Oversize Loads',
          description: 'Brokering oversize and overweight loads',
          file: '4.8 Oversize Loads .pdf',
          pages: 14,
          size: '2.3 MB'
        },
        {
          title: '4.9 Military Freight',
          description: 'Understanding military freight operations',
          file: '4.9 Military Freight .pdf',
          pages: 6,
          size: '1.4 MB'
        }
      ]
    },
    {
      id: 'module6',
      title: 'Module 6: Insurance & Software',
      description: 'Insurance requirements and broker software',
      icon: '🛡️',
      lessons: [
        {
          title: '5.1 Carrier Insurance vs. Broker Bond',
          description: 'Understanding insurance requirements',
          file: '5.1 Carrier Insurance vs. Broker Bond .pdf',
          pages: 5,
          size: '1.3 MB'
        },
        {
          title: '5.2 Freight Broker Insurance',
          description: 'Additional insurance for freight brokers',
          file: '5.2 Freight Broker Insurance .pdf',
          pages: 5,
          size: '1.3 MB'
        },
        {
          title: '5.3 Freight Claims',
          description: 'Handling freight claims and disputes',
          file: '5.3 Freight Claims .pdf',
          pages: 12,
          size: '2.1 MB'
        },
        {
          title: '5.4 Freight Broker Software',
          description: 'Software solutions for freight brokers',
          file: '5.4 Freight Broker Software .pdf',
          pages: 11,
          size: '2.0 MB'
        },
        {
          title: '5.5 Software Reporting & Analysis',
          description: 'Using software for business analysis',
          file: '5.5 Software Reporting & Analysis .pdf',
          pages: 5,
          size: '1.3 MB'
        }
      ]
    },
    {
      id: 'module7',
      title: 'Module 7: Business & Finance',
      description: 'Tax planning, accounting, and business management',
      icon: '📊',
      lessons: [
        {
          title: '6.1 Tax Planning',
          description: 'Tax strategies for freight brokers',
          file: '6.1 Tax Planning .pdf',
          pages: 12,
          size: '2.0 MB'
        },
        {
          title: '6.2 Incorporate vs. LLC',
          description: 'Choosing the right business structure',
          file: '6.2 Incorporate vs. LLC .pdf',
          pages: 9,
          size: '1.8 MB'
        },
        {
          title: '6.3 Principles of Accounting Part I',
          description: 'Basic accounting principles for your business',
          file: '6.3 Principles of Accounting Part I .pdf',
          pages: 7,
          size: '1.5 MB'
        },
        {
          title: '6.4 Principles of Accounting Part II',
          description: 'Advanced accounting concepts',
          file: '6.4 Principles of Accounting Part II .pdf',
          pages: 13,
          size: '2.2 MB'
        },
        {
          title: '6.5 IRA',
          description: 'Retirement planning for self-employed brokers',
          file: '6.5 IRA .pdf',
          pages: 4,
          size: '1.2 MB'
        },
        {
          title: '6.6 Freight Agent Acquisition',
          description: 'Hiring and managing freight agents',
          file: '6.6 Freight Agent Acquisition .pdf',
          pages: 7,
          size: '1.5 MB'
        }
      ]
    }
  ]

  // Get current module lessons
  const currentModule = modules.find(m => m.id === activeModule)
  const lessons = currentModule ? currentModule.lessons : []

  // PDF Viewer Modal Component
  const PdfViewer = ({ pdf, onClose }) => {
    if (!pdf) return null

    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
        <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
          <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
            <div>
              <h3 className="font-semibold text-lg">{pdf.title}</h3>
              <p className="text-sm text-gray-500">{pdf.pages} pages • {pdf.size}</p>
            </div>
            <button 
              onClick={onClose} 
              className="text-gray-500 hover:text-gray-700 text-2xl hover:bg-gray-200 p-2 rounded-lg transition"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 p-4 overflow-auto">
            <iframe
              src={`/training/pdfs/${pdf.file}`}
              className="w-full h-[70vh] rounded-lg border"
              title={pdf.title}
            />
          </div>
          <div className="p-4 border-t bg-gray-50 rounded-b-lg flex justify-between items-center">
            <button
              onClick={() => {
                const link = document.createElement('a')
                link.href = `/training/pdfs/${pdf.file}`
                link.download = pdf.file
                link.click()
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              ⬇️ Download PDF
            </button>
            <button
              onClick={onClose}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Calculate total lessons and progress
  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">📚 Broker Training Hub</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete freight brokerage training with {totalLessons} comprehensive lessons
          </p>
          <div className="mt-4 flex justify-center gap-4 flex-wrap">
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm">
              🎯 {modules.length} Modules
            </span>
            <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm">
              📄 {totalLessons} Lessons
            </span>
            <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm">
              📖 Self-Paced
            </span>
          </div>
        </div>

        {/* Module Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
          {modules.map((module) => (
            <button
              key={module.id}
              onClick={() => setActiveModule(module.id)}
              className={`p-3 rounded-lg text-center transition ${
                activeModule === module.id
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow border hover:scale-105'
              }`}
            >
              <div className="text-2xl mb-1">{module.icon}</div>
              <div className="text-xs font-medium leading-tight">
                {module.title.replace('Module ', 'M')}
              </div>
              <div className="text-[10px] opacity-75 mt-1">
                {module.lessons.length} lessons
              </div>
            </button>
          ))}
        </div>

        {/* Module Content */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">{currentModule?.title}</h2>
            <p className="text-gray-600">{currentModule?.description}</p>
          </div>

          <div className="space-y-3">
            {lessons.map((lesson, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 hover:shadow-md transition bg-gray-50 hover:bg-white"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-gray-400 text-sm font-mono">
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-semibold text-lg">{lesson.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{lesson.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span>📄 {lesson.pages} pages</span>
                      <span>💾 {lesson.size}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => setSelectedPdf(lesson)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium"
                    >
                      View
                    </button>
                    <button
                      onClick={() => {
                        const link = document.createElement('a')
                        link.href = `/training/pdfs/${lesson.file}`
                        link.download = lesson.file
                        link.click()
                      }}
                      className="bg-gray-200 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-300 transition text-sm"
                    >
                      ⬇️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-4 text-center">
            <div className="text-2xl font-bold">{modules.length}</div>
            <div className="text-sm opacity-90">Training Modules</div>
          </div>
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg p-4 text-center">
            <div className="text-2xl font-bold">{totalLessons}</div>
            <div className="text-sm opacity-90">Total Lessons</div>
          </div>
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg p-4 text-center">
            <div className="text-2xl font-bold">100%</div>
            <div className="text-sm opacity-90">PDF Included</div>
          </div>
          <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-lg p-4 text-center">
            <div className="text-2xl font-bold">24/7</div>
            <div className="text-sm opacity-90">Access Available</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Your Broker Career?</h2>
          <p className="mb-6 text-blue-100">
            Complete all modules and become a certified freight broker
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
            >
              Get Certified
            </Link>
            <Link
              href="/get-quote"
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>

      {/* PDF Viewer Modal */}
      {selectedPdf && (
        <PdfViewer pdf={selectedPdf} onClose={() => setSelectedPdf(null)} />
      )}
    </div>
  )
}
