'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Navbar } from '@/components/Navbar';

// Extended Itel product data with categories
const itelProducts = [
  // Hybrid Products
  { id: 1, name: 'Itel Power Pro 3K', category: 'Hybrid', price: '£2,499', description: '3000W Hybrid Inverter', image: '/images/macbook-air-m3.jpg' },
  { id: 2, name: 'Itel Power Pro Max', category: 'Hybrid', price: '£3,999', description: '5000W Hybrid Inverter', image: '/images/apple-store/macbook-pro-1.jpg' },
  { id: 3, name: 'Itel Hybrid Pro 6K', category: 'Hybrid', price: '£4,499', description: '6000W Hybrid System', image: '/images/macbook-air-m3.jpg' },
  { id: 4, name: 'Itel Hybrid Elite 8K', category: 'Hybrid', price: '£5,999', description: '8000W Premium Hybrid', image: '/images/apple-store/macbook-pro-1.jpg' },
  
  // Off-Grid Products  
  { id: 5, name: 'Itel Off-Grid 2K', category: 'Off-grid', price: '£1,999', description: '2000W Off-Grid System', image: '/images/apple-store/imac-1.jpg' },
  { id: 6, name: 'Itel Off-Grid Pro 4K', category: 'Off-grid', price: '£3,299', description: '4000W Off-Grid Solution', image: '/images/iphone-16-pro.jpg' },
  { id: 7, name: 'Itel Remote Power', category: 'Off-grid', price: '£2,799', description: 'Remote Area Power System', image: '/images/apple-store/imac-1.jpg' },
  { id: 8, name: 'Itel Cabin Pro', category: 'Off-grid', price: '£3,599', description: 'Cabin & RV System', image: '/images/iphone-16-pro.jpg' },
  
  // On-Grid Products
  { id: 9, name: 'Itel Grid Tie 5K', category: 'On-grid', price: '£2,299', description: '5000W Grid-Tie Inverter', image: '/images/macbook-air-m3.jpg' },
  { id: 10, name: 'Itel Grid Pro 10K', category: 'On-grid', price: '£4,199', description: '10000W Grid-Tie System', image: '/images/apple-store/macbook-pro-1.jpg' },
  { id: 11, name: 'Itel Commercial Grid', category: 'On-grid', price: '£6,799', description: 'Commercial Grid Solution', image: '/images/apple-store/imac-1.jpg' },
  { id: 12, name: 'Itel Grid Master', category: 'On-grid', price: '£5,499', description: 'Advanced Grid Integration', image: '/images/iphone-16-pro.jpg' },
  
  // Additional Products
  { id: 13, name: 'Itel Solar Mono 400W', category: 'Hybrid', price: '£299', description: 'Monocrystalline Panel', image: '/images/apple-store/imac-1.jpg' },
  { id: 14, name: 'Itel PowerBank Pro', category: 'Off-grid', price: '£999', description: 'Lithium Battery Storage', image: '/images/iphone-16-pro.jpg' },
];

const categories = ['All products', 'Hybrid', 'Off-grid', 'On-grid'];

export default function ItelPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const productScrollRef = useRef<HTMLDivElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState('All products');
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Filter products based on selected category
  const filteredProducts = selectedCategory === 'All products' 
    ? itelProducts 
    : itelProducts.filter(product => product.category === selectedCategory);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const scrollProducts = (direction: 'left' | 'right') => {
    if (productScrollRef.current) {
      const scrollAmount = 300;
      productScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const scrollAmount = 150;
      categoryScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Handle arrow click - moves to next/previous category
  const handleArrowClick = (direction: 'left' | 'right') => {
    const currentIndex = categories.indexOf(selectedCategory);
    let newIndex;
    
    if (direction === 'right' && currentIndex < categories.length - 1) {
      newIndex = currentIndex + 1;
    } else if (direction === 'left' && currentIndex > 0) {
      newIndex = currentIndex - 1;
    } else {
      return; // Already at the end
    }
    
    const newCategory = categories[newIndex];
    setSelectedCategory(newCategory);
    
    // Scroll to show the selected category
    scrollCategories(direction);
  };

  // Check scroll position and update arrow visibility
  const handleCategoryScroll = () => {
    if (!categoryScrollRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = categoryScrollRef.current;
    const currentIndex = categories.indexOf(selectedCategory);
    
    // Show left arrow if not at first category
    setShowLeftArrow(currentIndex > 0);
    
    // Show right arrow if not at last category
    setShowRightArrow(currentIndex < categories.length - 1);
  };

  // Initialize arrow visibility when component mounts or category changes
  useEffect(() => {
    const currentIndex = categories.indexOf(selectedCategory);
    setShowLeftArrow(currentIndex > 0);
    setShowRightArrow(currentIndex < categories.length - 1);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* Mac-style Header */}
      <section className="pt-11">
        <div className="text-center py-12">
          <h1 className="text-6xl font-normal text-black mb-8">Itel</h1>
        </div>
      </section>

      {/* Product Categories and Horizontal Scrolling Grid */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        {/* Category Filter Tabs - Apple Style Horizontal Scroll */}
        <div className="flex justify-center mb-12 px-4">
          {/* Desktop Version - No embedded arrows */}
          <div className="hidden sm:block">
            <div className="flex bg-gray-100 rounded-full p-1 shadow-sm">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                    selectedCategory === category
                      ? 'bg-black text-white shadow-lg'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Version - With embedded arrows */}
          <div className="sm:hidden relative w-full max-w-sm">
            <div 
              ref={categoryScrollRef}
              onScroll={handleCategoryScroll}
              className="flex bg-gray-100 rounded-full p-1 shadow-sm overflow-x-auto scrollbar-hide scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                    selectedCategory === category
                      ? 'bg-black text-white shadow-lg'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            
            {/* Embedded Left Arrow */}
            {showLeftArrow && (
              <button
                onClick={() => handleArrowClick('left')}
                className="absolute left-1 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md z-10 hover:bg-gray-50 transition-colors"
              >
                <ChevronLeft size={14} />
              </button>
            )}
            
            {/* Embedded Right Arrow */}
            {showRightArrow && (
              <button
                onClick={() => handleArrowClick('right')}
                className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md z-10 hover:bg-gray-50 transition-colors"
              >
                <ChevronRight size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Horizontal Scrolling Product Grid */}
        <div className="relative">
          {/* Scroll Navigation Buttons */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-medium text-gray-900">
              {selectedCategory === 'All products' ? 'All Itel Products' : `Itel ${selectedCategory} Systems`}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => scrollProducts('left')}
                className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => scrollProducts('right')}
                className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Scrollable Product Container - Mobile Responsive */}
          <div 
            ref={productScrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 scroll-smooth snap-x snap-mandatory"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {filteredProducts.map((product) => (
              <div key={product.id} className="min-w-[280px] text-center group flex-shrink-0 snap-start">
                <div className="aspect-square bg-gray-50 rounded-2xl mb-6 p-8 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={200}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-2xl font-medium mb-1 text-gray-900">{product.name}</h3>
                <p className="text-gray-600 mb-1 text-sm">{product.description}</p>
                <p className="text-sm text-gray-500 mb-4">From {product.price}</p>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors w-full">
                  Buy
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative mb-20">
        <div className="bg-black text-white py-24 px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-normal mb-6">
              If you can dream it,<br />Itel can do it.
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              From residential rooftops to commercial installations, Itel delivers clean energy solutions that power your vision of independence.
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition-colors">
              Learn more
            </button>
          </div>
        </div>
      </section>

      {/* Why Itel Section */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-normal mb-4">Why Itel is the best choice for solar energy.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-medium mb-3">Peak Performance</h3>
            <p className="text-gray-600">Industry-leading 99.5% efficiency ratings deliver maximum energy harvest from every ray of sunlight.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🔒</span>
            </div>
            <h3 className="text-xl font-medium mb-3">Built to Last</h3>
            <p className="text-gray-600">15-year warranty backed by rigorous testing and premium components for decades of reliable service.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="text-xl font-medium mb-3">Smart Control</h3>
            <p className="text-gray-600">Monitor and optimize your system remotely with our intelligent app and 24/7 cloud-based analytics.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="text-xl font-medium mb-3">Future Ready</h3>
            <p className="text-gray-600">Advanced grid-tie technology and battery integration prepare you for tomorrow's energy landscape.</p>
          </div>
        </div>
      </section>

      {/* Horizontal Scroll Section - "Get to know Itel" */}
      <section className="mb-20">
        <div className="max-w-7xl mx-auto px-4 mb-8">
          <div className="flex justify-between items-center">
            <h2 className="text-4xl font-normal">Get to know Itel.</h2>
            <div className="flex gap-2">
              <button
                onClick={() => scroll('left')}
                className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
        
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide px-4 pb-4 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="min-w-[320px] bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-8 text-white flex-shrink-0">
            <h3 className="text-2xl font-medium mb-4">Advanced MPPT Technology</h3>
            <p className="text-blue-100 mb-6">Maximize energy harvest with intelligent power point tracking that adapts to changing conditions.</p>
            <div className="w-full h-32 bg-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-4xl">⚡</span>
            </div>
          </div>

          <div className="min-w-[320px] bg-gradient-to-br from-green-600 to-teal-700 rounded-2xl p-8 text-white flex-shrink-0">
            <h3 className="text-2xl font-medium mb-4">Smart Grid Integration</h3>
            <p className="text-green-100 mb-6">Seamlessly connect to the grid with automatic switching and load balancing capabilities.</p>
            <div className="w-full h-32 bg-green-800 rounded-lg flex items-center justify-center">
              <span className="text-4xl">🔌</span>
            </div>
          </div>

          <div className="min-w-[320px] bg-gradient-to-br from-orange-600 to-red-700 rounded-2xl p-8 text-white flex-shrink-0">
            <h3 className="text-2xl font-medium mb-4">Battery Management</h3>
            <p className="text-orange-100 mb-6">Intelligent charging algorithms extend battery life while ensuring optimal energy storage.</p>
            <div className="w-full h-32 bg-orange-800 rounded-lg flex items-center justify-center">
              <span className="text-4xl">🔋</span>
            </div>
          </div>

          <div className="min-w-[320px] bg-gradient-to-br from-purple-600 to-pink-700 rounded-2xl p-8 text-white flex-shrink-0">
            <h3 className="text-2xl font-medium mb-4">Remote Monitoring</h3>
            <p className="text-purple-100 mb-6">Track performance, diagnose issues, and optimize settings from anywhere in the world.</p>
            <div className="w-full h-32 bg-purple-800 rounded-lg flex items-center justify-center">
              <span className="text-4xl">📱</span>
            </div>
          </div>

          <div className="min-w-[320px] bg-gradient-to-br from-gray-800 to-black rounded-2xl p-8 text-white flex-shrink-0">
            <h3 className="text-2xl font-medium mb-4">Weather Protection</h3>
            <p className="text-gray-300 mb-6">IP65-rated enclosures protect against dust, moisture, and extreme weather conditions.</p>
            <div className="w-full h-32 bg-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-4xl">🛡️</span>
            </div>
          </div>
        </div>
      </section>

      {/* Help me choose Section */}
      <section className="bg-gray-50 py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-normal mb-6">Help me choose.</h2>
              <p className="text-xl text-gray-600 mb-8">
                Answer a few questions to find the right solar solution for your home or business.
              </p>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition-colors">
                Get started
              </button>
            </div>
            <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🏠</div>
                <p className="text-gray-600 font-medium">Solar Consultation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Switch to Itel Section */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-normal mb-6">Switch to Itel.</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="text-center">
            <h3 className="text-2xl font-medium mb-4">Upgrade your existing system</h3>
            <p className="text-gray-600 mb-6">
              Trade in your old inverter and upgrade to Itel's advanced hybrid technology with exclusive trade-in pricing.
            </p>
            <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl h-64 flex items-center justify-center mb-6">
              <div className="text-center">
                <div className="text-5xl mb-2">🔄</div>
                <p className="font-medium text-gray-700">System Upgrade</p>
              </div>
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-medium mb-4">Professional installation</h3>
            <p className="text-gray-600 mb-6">
              Our certified technicians ensure seamless installation and system integration with comprehensive warranty coverage.
            </p>
            <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-xl h-64 flex items-center justify-center mb-6">
              <div className="text-center">
                <div className="text-5xl mb-2">👷</div>
                <p className="font-medium text-gray-700">Professional Installation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Itel Essentials Section */}
      <section className="bg-gray-50 py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-normal mb-6">Itel essentials.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 mb-4 h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">📊</div>
                  <p className="text-sm text-gray-600">Monitoring Kit</p>
                </div>
              </div>
              <h3 className="text-lg font-medium mb-2">Smart Monitoring Kit</h3>
              <p className="text-gray-600 text-sm mb-2">Real-time system analytics</p>
              <p className="font-medium">£199</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 mb-4 h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🔧</div>
                  <p className="text-sm text-gray-600">Mounting System</p>
                </div>
              </div>
              <h3 className="text-lg font-medium mb-2">Premium Mounting</h3>
              <p className="text-gray-600 text-sm mb-2">Roof and ground systems</p>
              <p className="font-medium">£299</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 mb-4 h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">⚠️</div>
                  <p className="text-sm text-gray-600">Safety Disconnect</p>
                </div>
              </div>
              <h3 className="text-lg font-medium mb-2">Safety Disconnect</h3>
              <p className="text-gray-600 text-sm mb-2">Code-compliant protection</p>
              <p className="font-medium">£149</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 mb-4 h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🔌</div>
                  <p className="text-sm text-gray-600">Cable Management</p>
                </div>
              </div>
              <h3 className="text-lg font-medium mb-2">Cable Kit</h3>
              <p className="text-gray-600 text-sm mb-2">Professional grade wiring</p>
              <p className="font-medium">£99</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-black text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-normal mb-6">Unlock the world of clean energy.</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of homeowners and businesses already powering their future with Itel solar solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition-colors">
              Get Quote
            </button>
            <button className="border border-gray-600 text-white px-8 py-3 rounded-full font-medium hover:border-gray-400 transition-colors">
              Find Installer
            </button>
          </div>
        </div>
      </section>

      {/* CSS for hiding scrollbar */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
