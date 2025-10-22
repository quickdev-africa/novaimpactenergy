export default function PVModulesPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            PV Solar Modules
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            High-efficiency monocrystalline silicon solar panels engineered for maximum energy yield.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              wattage: '405W',
              title: 'Monocrystalline',
              price: '₦42,000',
              efficiency: '21.2%',
              features: ['Half-cut cell design', '12-year product warranty', '25-year performance', 'IP67 junction box']
            },
            {
              wattage: '450W',
              title: 'High Efficiency',
              price: '₦48,000',
              efficiency: '22.1%',
              features: ['PERC technology', '15-year product warranty', '30-year performance', 'Anti-reflective coating'],
              popular: true
            },
            {
              wattage: '540W',
              title: 'Bifacial Premium',
              price: '₦65,000',
              efficiency: '21.8%',
              features: ['Bifacial design', '15-year product warranty', '30-year performance', 'Dual glass construction']
            }
          ].map((module, index) => (
            <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg relative ${module.popular ? 'ring-2 ring-orange-500' : ''}`}>
              {module.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                  Best Value
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="text-4xl mb-4">☀️</div>
                <div className="text-3xl font-bold text-orange-600 mb-2">{module.wattage}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h3>
                <div className="text-lg text-orange-600 font-semibold mb-2">{module.efficiency} Efficiency</div>
                <div className="text-2xl font-bold text-gray-900">{module.price}</div>
              </div>

              <ul className="space-y-3 mb-8">
                {module.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-6 rounded-full font-medium transition-colors ${
                module.popular 
                  ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                  : 'border-2 border-gray-300 hover:border-orange-500 hover:text-orange-500'
              }`}>
                Get Quote
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}