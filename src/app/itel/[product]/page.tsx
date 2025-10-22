'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductWithConfiguration } from '@/types/database';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';
import { fetchProductBySlug } from '@/lib/supabase-queries';

interface ProductDetailsPageProps {
  params: {
    product: string;
  };
}

export default function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const [product, setProduct] = useState<ProductWithConfiguration | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Fetch product data
  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      const { data, error } = await fetchProductBySlug(params.product);
      
      if (error || !data) {
        notFound();
      }
      
      setProduct(data);
      setLoading(false);
    };

    loadProduct();
  }, [params.product]);

  // Get product images
  const getProductImages = (): string[] => {
    if (!product) return [];
    
    const images = [];
    if (product.featured_image) images.push(product.featured_image);
    if (product.gallery_images) images.push(...product.gallery_images);
    
    return images.length > 0 ? images : ['/images/placeholder-product.svg'];
  };

  const productImages = getProductImages();

  if (loading) {
    return (
      <div className="min-h-screen bg-light-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container-max section-padding py-4">
          <nav className="text-sm text-gray-600">
            <Link href="/" className="hover:text-dark transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/itel" className="hover:text-dark transition-colors">Itel</Link>
            <span className="mx-2">›</span>
            <span className="text-dark font-medium">{product.name}</span>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white">
        <div className="container-max section-padding py-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Product Images */}
            <div>
              {/* Main Image */}
              <div className="aspect-square bg-light-bg rounded-3xl overflow-hidden shadow-apple mb-6">
                <Image
                  src={productImages[currentImageIndex]}
                  alt={product.name}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>

              {/* Image Thumbnails */}
              {productImages.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {productImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        index === currentImageIndex 
                          ? 'border-accent' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${product.name} view ${index + 1}`}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full mb-4">
                  Itel Premium Series
                </span>
                <h1 className="text-display text-dark mb-4">{product.name}</h1>
                <p className="text-body text-gray-600 mb-6">{product.description}</p>
              </div>

              {/* Price */}
              <div className="mb-8">
                <span className="text-caption text-gray-500">Starting from</span>
                <div className="text-3xl font-bold text-dark mb-2">
                  {formatCurrency(product.base_price)}
                </div>
                <p className="text-sm text-gray-600">Price varies based on configuration</p>
              </div>

              {/* Key Features */}
              <div className="mb-8">
                <h3 className="text-headline text-dark mb-4">Key Features</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-body text-gray-700">Hybrid solar inverter with built-in MPPT charge controller</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-body text-gray-700">Advanced battery management system with LiFePO₄ compatibility</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-body text-gray-700">Grid-tie capability with automatic switching</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-body text-gray-700">Wi-Fi monitoring with mobile app support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-body text-gray-700">Professional installation and 2-year warranty</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Link href={`/itel/${params.product}/configure`} className="flex-1">
                  <Button className="w-full" size="lg">
                    Configure System
                  </Button>
                </Link>
                <Button variant="secondary" size="lg">
                  Get Quote
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="bg-light-bg">
        <div className="container-max section-padding py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-display text-dark text-center mb-12">Technical Specifications</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Power Specifications */}
              <div className="card p-8">
                <h3 className="text-headline text-dark mb-6">Power & Capacity</h3>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Continuous Power Output</span>
                    <span className="font-medium">5.5kVA / 4.4kW</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Peak Power</span>
                    <span className="font-medium">11kW (2x rated power)</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Input Voltage Range</span>
                    <span className="font-medium">90-280V AC</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Output Voltage</span>
                    <span className="font-medium">220V ±5% AC</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Frequency</span>
                    <span className="font-medium">50Hz ±1%</span>
                  </div>
                </div>
              </div>

              {/* Solar & Battery */}
              <div className="card p-8">
                <h3 className="text-headline text-dark mb-6">Solar & Battery</h3>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Max Solar Input</span>
                    <span className="font-medium">8kW (MPPT)</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Solar Voltage Range</span>
                    <span className="font-medium">60-150V DC</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Battery Type</span>
                    <span className="font-medium">LiFePO₄ / Lead Acid</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Battery Voltage</span>
                    <span className="font-medium">48V DC</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Charging Current</span>
                    <span className="font-medium">Up to 120A</span>
                  </div>
                </div>
              </div>

              {/* Physical & Environmental */}
              <div className="card p-8">
                <h3 className="text-headline text-dark mb-6">Physical & Environmental</h3>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Dimensions</span>
                    <span className="font-medium">485 × 375 × 155mm</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Weight</span>
                    <span className="font-medium">28kg</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Operating Temperature</span>
                    <span className="font-medium">-10°C to +50°C</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Protection Rating</span>
                    <span className="font-medium">IP21</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cooling</span>
                    <span className="font-medium">Smart fan control</span>
                  </div>
                </div>
              </div>

              {/* Connectivity & Features */}
              <div className="card p-8">
                <h3 className="text-headline text-dark mb-6">Connectivity & Features</h3>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Display</span>
                    <span className="font-medium">LCD with backlight</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Communication</span>
                    <span className="font-medium">Wi-Fi, RS485</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Mobile App</span>
                    <span className="font-medium">iOS & Android</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-600">Warranty</span>
                    <span className="font-medium">2 years standard</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Certifications</span>
                    <span className="font-medium">CE, FCC, RoHS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white">
        <div className="container-max section-padding py-16">
          <div className="text-center">
            <h2 className="text-display text-dark mb-6">Ready to Configure Your System?</h2>
            <p className="text-body text-gray-600 max-w-2xl mx-auto mb-8">
              Use our Apple-style configurator to customize this inverter with the perfect 
              battery capacity, solar panels, and accessories for your specific needs.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href={`/itel/${params.product}/configure`}>
                <Button size="lg">
                  Start Configuration
                </Button>
              </Link>
              <Button variant="secondary" size="lg">
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}