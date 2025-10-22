export default function BatteriesPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Battery Storage Solutions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            High-performance LiFePO₄ batteries designed for maximum reliability and longevity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              capacity: '5kWh',
              title: 'Residential Basic',
              price: '₦145,000',
              features: ['4-6 hours backup', '6000+ cycles', 'Basic BMS', '5-year warranty']
            },
            {
              capacity: '10kWh',
              title: 'Residential Standard',
              price: '₦285,000',
              features: ['8-12 hours backup', '6000+ cycles', 'Advanced BMS', '7-year warranty'],
              popular: true
            },
            {
              capacity: '15kWh',
              title: 'Residential Premium',
              price: '₦425,000',
              features: ['12-18 hours backup', '8000+ cycles', 'Smart BMS', '10-year warranty']
            }
          ].map((battery, index) => (
            <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg relative ${battery.popular ? 'ring-2 ring-blue-600' : ''}`}>
              {battery.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="text-4xl mb-4">🔋</div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{battery.capacity}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{battery.title}</h3>
                <div className="text-2xl font-bold text-gray-900">{battery.price}</div>
              </div>

              <ul className="space-y-3 mb-8">
                {battery.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-6 rounded-full font-medium transition-colors ${
                battery.popular 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                  : 'border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600'
              }`}>
                Configure System
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}