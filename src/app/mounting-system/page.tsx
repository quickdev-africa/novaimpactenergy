export default function MountingSystemPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Mounting Systems
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Engineered mounting solutions for secure and optimal solar panel installations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              type: 'Roof Mount',
              title: 'Residential Rail System',
              price: '₦8,500/panel',
              installation: 'Easy Install',
              features: ['Aluminum construction', 'Wind load rated', 'Grounding integrated', '25-year warranty']
            },
            {
              type: 'Ground Mount',
              title: 'Commercial Array',
              price: '₦12,000/panel',
              installation: 'Professional',
              features: ['Steel framework', 'Adjustable tilt', 'Foundation included', '30-year warranty'],
              popular: true
            },
            {
              type: 'Tracker System',
              title: 'Dual-Axis Tracker',
              price: '₦28,000/panel',
              installation: 'Expert Level',
              features: ['Maximum efficiency', 'Automated tracking', 'Weather resistant', '20-year warranty']
            }
          ].map((mount, index) => (
            <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg relative ${mount.popular ? 'ring-2 ring-purple-600' : ''}`}>
              {mount.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                  Recommended
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="text-4xl mb-4">🔧</div>
                <div className="text-lg font-semibold text-purple-600 mb-2">{mount.type}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{mount.title}</h3>
                <div className="text-sm text-gray-500 mb-2">{mount.installation}</div>
                <div className="text-2xl font-bold text-gray-900">{mount.price}</div>
              </div>

              <ul className="space-y-3 mb-8">
                {mount.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-6 rounded-full font-medium transition-colors ${
                mount.popular 
                  ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                  : 'border-2 border-gray-300 hover:border-purple-600 hover:text-purple-600'
              }`}>
                Calculate Mounting
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}