'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/database';
import { fetchProductsByCategory } from '@/lib/supabase-queries';
import { formatCurrency } from '@/lib/utils';
import Button from '@/components/ui/Button';

export default function ITelBrandPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      // For now, fetch all products - later we'll filter by iTel brand
      const { data, error } = await fetchProductsByCategory('550e8400-e29b-41d4-a716-446655440001');
      
      if (data) {
        setProducts(data);
      }
      
      setLoading(false);
    };

    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container-max section-padding py-4">
          <nav className="text-sm text-gray-600">
            <Link href="/" className="hover:text-dark transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-dark font-medium">iTel</span>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white to-light-bg">
        <div className="container-max section-padding py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Brand Content */}
            <div>
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-accent/10 text-accent text-sm font-medium rounded-full mb-6">
                  Premium Solar Solutions
                </span>
                <h1 className="text-display text-dark mb-6">
                  <span className="text-accent">iTel</span> Hybrid Inverters
                </h1>
                <p className="text-body text-gray-600 mb-8">
                  Experience the future of energy independence with iTel's premium hybrid solar inverters. 
                  Advanced technology meets Apple-inspired design for the ultimate power solution.
                </p>
              </div>

              {/* Brand Features */}
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Smart Energy Management</h3>
                    <p className="text-sm text-gray-600">AI-powered optimization for maximum efficiency</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Mobile Monitoring</h3>
                    <p className="text-sm text-gray-600">Real-time control from anywhere</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Premium Quality</h3>
                    <p className="text-sm text-gray-600">Built to last with superior components</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Expert Support</h3>
                    <p className="text-sm text-gray-600">Professional installation & service</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button size="lg">
                  Explore Products
                </Button>
                <Button variant="secondary" size="lg">
                  Download Catalog
                </Button>
              </div>
            </div>

            {/* Brand Image */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-accent/5 to-accent/20 rounded-3xl overflow-hidden shadow-apple">
                <Image
                  src="/images/placeholder-product.svg"
                  alt="iTel Hybrid Inverter"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-apple p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">2Y</div>
                  <div className="text-xs text-gray-600">Warranty</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="bg-white">
        <div className="container-max section-padding py-16">
          <div className="text-center mb-12">
            <h2 className="text-display text-dark mb-6">Our Product Range</h2>
            <p className="text-body text-gray-600 max-w-2xl mx-auto">
              Discover our comprehensive range of hybrid solar inverters, each designed to deliver 
              exceptional performance and reliability for your energy needs.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
              <p className="text-gray-600">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">⚡</div>
              <h3 className="text-headline text-dark mb-4">Products Coming Soon</h3>
              <p className="text-body text-gray-600 mb-8">
                We're preparing our iTel product lineup. Check back soon for our premium inverter collection!
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="group">
                  <div className="card overflow-hidden hover:shadow-xl transition-all duration-300 group-hover:scale-[1.02]">
                    {/* Product Image */}
                    <div className="aspect-square bg-gray-50 overflow-hidden">
                      <Image
                        src={product.featured_image || '/images/placeholder-product.svg'}
                        alt={product.name}
                        width={400}
                        height={400}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    {/* Product Info */}
                    <div className="p-6">
                      <h3 className="text-headline text-dark mb-2">
                        {product.name}
                      </h3>
                      <p className="text-body text-gray-600 mb-4 line-clamp-2">
                        {product.description}
                      </p>
                      
                      {/* Price */}
                      <div className="mb-6">
                        <span className="text-caption text-gray-500">Starting from</span>
                        <div className="text-xl font-bold text-dark">
                          {formatCurrency(product.base_price)}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-3">
                        <Link href={`/itel/${product.slug}`} className="block">
                          <Button className="w-full">
                            View Details
                          </Button>
                        </Link>
                        <Link href={`/itel/${product.slug}/configure`} className="block">
                          <Button variant="secondary" className="w-full">
                            Configure System
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why iTel Section */}
      <section className="bg-light-bg">
        <div className="container-max section-padding py-16">
          <div className="text-center mb-12">
            <h2 className="text-display text-dark mb-6">Why Choose iTel?</h2>
            <p className="text-body text-gray-600 max-w-2xl mx-auto">
              Experience the difference that premium engineering and thoughtful design can make 
              in your energy independence journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Advanced Technology */}
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-headline text-dark mb-4">Advanced Technology</h3>
              <p className="text-body text-gray-600">
                Cutting-edge MPPT algorithms and smart battery management for optimal performance 
                in all weather conditions.
              </p>
            </div>

            {/* Apple-Style Design */}
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                </svg>
              </div>
              <h3 className="text-headline text-dark mb-4">Premium Design</h3>
              <p className="text-body text-gray-600">
                Sleek, minimalist design inspired by Apple's aesthetic philosophy. 
                Beautiful products that complement modern homes.
              </p>
            </div>

            {/* Comprehensive Support */}
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 12h.01M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                </svg>
              </div>
              <h3 className="text-headline text-dark mb-4">Complete Support</h3>
              <p className="text-body text-gray-600">
                From initial consultation to installation and ongoing maintenance, 
                our expert team supports you every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white">
        <div className="container-max section-padding py-16">
          <div className="text-center">
            <h2 className="text-display text-dark mb-6">Ready to Go Solar?</h2>
            <p className="text-body text-gray-600 max-w-2xl mx-auto mb-8">
              Take the first step towards energy independence with iTel's premium hybrid inverters. 
              Configure your perfect system today.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg">
                Start Configuration
              </Button>
              <Button variant="secondary" size="lg">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}