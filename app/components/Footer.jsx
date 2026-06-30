import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Surehaul Freight</h3>
            <p className="text-gray-400 text-sm">
              Connecting shippers with trusted carriers across the United States.
            </p>
            <div className="mt-4 flex space-x-4">
              <span className="text-gray-400">📞 (657) 767-9328</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About</Link></li>
              <li><Link href="/services" className="hover:text-white transition">Services</Link></li>
              <li><Link href="/get-quote" className="hover:text-white transition">Get a Quote</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">For Carriers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/carrier-onboarding" className="hover:text-white transition">Become a Carrier</Link></li>
              <li><Link href="/carrier-onboarding" className="hover:text-white transition">Carrier Requirements</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span>📞</span>
                <span>(657) 767-9328</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✉️</span>
                <span>Admin@Surehaulfreight.com</span>
              </li>
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>Hamilton, Ohio</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Surehaul Freight. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
