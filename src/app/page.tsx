import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-light-bg">
      {/* Hero Section */}
      <div className="container-max section-padding py-20">
        <div className="text-center">
          <h1 className="text-display text-dark mb-6">
            Premium Solar Inverter Systems
          </h1>
          <p className="text-body text-gray-600 max-w-2xl mx-auto mb-8">
            Configure your perfect hybrid inverter system with our intuitive product configurator. 
            Apple-style design meets renewable energy innovation.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/itel" className="btn-primary">
              Explore iTel Products
            </Link>
            <Link href="/itel" className="btn-secondary">
              View All Brands
            </Link>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="container-max section-padding py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div className="card p-8">
            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
              <div className="text-gray-400 text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-lg mx-auto mb-4"></div>
                <p className="text-sm">Product Image</p>
                <p className="text-xs text-gray-500">Coming from Cloudinary</p>
              </div>
            </div>
          </div>

          {/* Configuration Preview */}
          <div className="space-y-6">
            <div>
              <h2 className="text-headline text-dark mb-2">
                Hybrid Solar Inverter 5.5kVA
              </h2>
              <p className="text-caption">
                Base Price: ₦485,000
              </p>
            </div>

            {/* Configuration Steps Preview */}
            <div className="space-y-4">
              {[
                'Power Rating: 5.5kVA / 4.4kW',
                'Inverter Type: Hybrid Mode',
                'Battery Storage: 10kWh LiFePO₄',
                'Solar Input: 5kW Array',
                'Mounting: Roof Mount (Pitched)',
                'Accessories: Breaker Kit + Surge Protection',
                'Monitoring: Wi-Fi + Mobile App',
                'Warranty: 2-Year Standard'
              ].map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent text-white text-xs flex items-center justify-center font-medium">
                    {index + 1}
                  </div>
                  <span className="text-body text-gray-700">{step}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <span className="text-headline">Total Price:</span>
                <span className="text-display text-accent">₦1,245,000</span>
              </div>
              <button className="btn-primary w-full">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Status Section */}
      <div className="container-max section-padding py-16 bg-white">
        <div className="text-center">
          <h2 className="text-headline text-dark mb-8">
            Platform Status
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card p-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">GitHub Connected</h3>
              <p className="text-caption">Repository: quickdev-africa/novaimpactenergy</p>
            </div>

            <div className="card p-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Vercel Deployed</h3>
              <p className="text-caption">Auto-deployment from main branch</p>
            </div>

            <div className="card p-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Supabase Linked</h3>
              <p className="text-caption">Database & Auth ready</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}