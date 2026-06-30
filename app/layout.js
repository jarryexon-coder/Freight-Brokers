import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export const metadata = {
  title: 'Surehaul Freight - Reliable Freight & Logistics',
  description: 'Connecting shippers with trusted carriers across the US. Get instant freight quotes, carrier onboarding, and logistics solutions.',
  keywords: 'freight brokerage, logistics, shipping, carrier onboarding, freight quotes, Surehaul Freight',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
