'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  return (
    <nav className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 hover:opacity-90 transition">
            <div className="bg-yellow-500 p-2 rounded-lg">
              <svg className="h-8 w-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight">Surehaul Freight</span>
              <span className="block text-xs text-blue-300">Freight & Logistics</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="hover:text-yellow-400 transition font-medium text-sm">Home</Link>
            <Link href="/about" className="hover:text-yellow-400 transition font-medium text-sm">About</Link>
            <Link href="/services" className="hover:text-yellow-400 transition font-medium text-sm">Services</Link>
            
            {/* Industries Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="hover:text-yellow-400 transition font-medium text-sm flex items-center gap-1"
              >
                Industries
                <svg className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-xl overflow-hidden">
                  <Link href="/industries" className="block px-4 py-2 hover:bg-blue-50 transition">All Industries</Link>
                  <Link href="/industries#construction" className="block px-4 py-2 hover:bg-blue-50 transition">Construction</Link>
                  <Link href="/industries#food" className="block px-4 py-2 hover:bg-blue-50 transition">Food & Beverage</Link>
                  <Link href="/industries#healthcare" className="block px-4 py-2 hover:bg-blue-50 transition">Healthcare</Link>
                  <Link href="/industries#retail" className="block px-4 py-2 hover:bg-blue-50 transition">Retail</Link>
                </div>
              )}
            </div>

            <Link href="/resources" className="hover:text-yellow-400 transition font-medium text-sm">Resources</Link>
            <Link href="/blog" className="hover:text-yellow-400 transition font-medium text-sm">Blog</Link>
            <Link href="/faq" className="hover:text-yellow-400 transition font-medium text-sm">FAQ</Link>
            <Link href="/testimonials" className="hover:text-yellow-400 transition font-medium text-sm">Testimonials</Link>
            <Link href="/rate-calculator" className="hover:text-yellow-400 transition font-medium text-sm">Rate Calculator</Link>
            <Link href="/get-quote" className="hover:text-yellow-400 transition font-medium text-sm">Get a Quote</Link>
            <Link href="/carrier-onboarding" className="hover:text-yellow-400 transition font-medium text-sm">Become a Carrier</Link>
            <Link href="/broker-training" className="hover:text-yellow-400 transition font-medium text-sm">Training</Link>
            <Link href="/contact" className="bg-yellow-500 text-blue-900 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition text-sm">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-blue-800 transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-blue-800 space-y-2 max-h-[80vh] overflow-y-auto">
            <Link href="/" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/about" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="/services" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>Services</Link>
            <Link href="/industries" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>Industries</Link>
            <Link href="/resources" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>Resources</Link>
            <Link href="/blog" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>Blog</Link>
            <Link href="/faq" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>FAQ</Link>
            <Link href="/testimonials" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>Testimonials</Link>
            <Link href="/rate-calculator" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>Rate Calculator</Link>
            <Link href="/get-quote" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>Get a Quote</Link>
            <Link href="/carrier-onboarding" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>Become a Carrier</Link>
            <Link href="/broker-training" className="block py-2 px-4 hover:bg-blue-800 rounded transition" onClick={() => setIsOpen(false)}>Training</Link>
            <Link href="/contact" className="block py-2 px-4 bg-yellow-500 text-blue-900 rounded font-semibold hover:bg-yellow-400 transition" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
