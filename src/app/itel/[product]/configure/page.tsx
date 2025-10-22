'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductWithConfiguration } from '@/types/database';
import ConfigGroup from '@/components/product/ConfigGroup';
import { Button } from '@/components/ui/Button';
import { formatCurrency, calculateConfigurationPrice } from '@/lib/utils';
import { fetchProductBySlug } from '@/lib/supabase-queries';

interface ConfigurePageProps {
  params: Promise<{
    product: string;
  }>;
}

export default function ConfigurePage({ params }: ConfigurePageProps) {
  const [product, setProduct] = useState<ProductWithConfiguration | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string | string[]>>({});
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [productSlug, setProductSlug] = useState<string>('');

  // Fetch product data
  useEffect(() => {
    const loadProduct = async () => {
      const resolvedParams = await params;
      setProductSlug(resolvedParams.product);
      
      setLoading(true);
      const { data, error } = await fetchProductBySlug(resolvedParams.product);
      
      if (error || !data) {
        notFound();
      }
      
      setProduct(data);
      setLoading(false);
    };

    loadProduct();
  }, [params]);

  // Handle option selection
  const handleSelectionChange = (groupId: string, optionIds: string | string[]) => {
    setSelectedOptions(prev => ({
      ...prev,
      [groupId]: optionIds
    }));
  };

  // Calculate total price
  const calculateTotalPrice = (): number => {
    if (!product) return 0;
    
    const allOptions = product.config_groups?.flatMap(group => group.options || []) || [];
    return calculateConfigurationPrice(product.base_price, selectedOptions, allOptions);
  };

  // Price calculator for individual options
  const priceCalculator = (optionId: string): number => {
    if (!product) return 0;
    
    const allOptions = product.config_groups?.flatMap(group => group.options || []) || [];
    const option = allOptions.find(opt => opt.id === optionId);
    return option?.price_delta || 0;
  };

  // Get product images
  const getProductImages = (): string[] => {
    if (!product) return [];
    
    const images = [];
    if (product.featured_image) images.push(product.featured_image);
    if (product.gallery_images) images.push(...product.gallery_images);
    
    return images.length > 0 ? images : ['/images/placeholder-product.svg'];
  };

  const productImages = getProductImages();
  const totalPrice = calculateTotalPrice();

  if (loading) {
    return (
      <div className="min-h-screen bg-light-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading configurator...</p>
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
            <Link href={`/itel/${productSlug}`} className="hover:text-dark transition-colors">{product.name}</Link>
            <span className="mx-2">›</span>
            <span className="text-dark font-medium">Configure</span>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="container-max section-padding py-12">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Product Gallery */}
          <div className="lg:sticky lg:top-8 lg:h-fit">
            {/* Main Image */}
            <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-apple mb-6">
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

            {/* Product Info */}
            <div className="mt-8">
              <h1 className="text-display text-dark mb-4">{product.name}</h1>
              <p className="text-body text-gray-600 mb-6">{product.description}</p>
              
              {/* Base Price */}
              <div className="mb-6">
                <span className="text-caption text-gray-500">Starting from</span>
                <div className="text-2xl font-bold text-dark">
                  {formatCurrency(product.base_price)}
                </div>
              </div>

              {/* Back to Product Button */}
              <Link 
                href={`/itel/${productSlug}`}
                className="inline-flex items-center text-accent hover:text-accent/80 transition-colors mb-4"
              >
                ← Back to Product Details
              </Link>
            </div>
          </div>

          {/* Right: Configuration */}
          <div>
            {/* Configuration Steps */}
            <div className="mb-8">
              <h2 className="text-headline text-dark mb-6">Configure Your System</h2>
              
              {product.config_groups
                ?.sort((a, b) => a.display_order - b.display_order)
                .map((group) => (
                  <ConfigGroup
                    key={group.id}
                    group={group}
                    selectedOptions={selectedOptions[group.id] || (group.selection_type === 'checkbox' ? [] : '')}
                    onSelectionChange={handleSelectionChange}
                    priceCalculator={priceCalculator}
                  />
                ))
              }
            </div>

            {/* Price Summary */}
            <div className="card p-8 mb-8">
              <h3 className="text-headline text-dark mb-6">Price Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-body text-gray-600">Base Price</span>
                  <span className="font-medium">{formatCurrency(product.base_price)}</span>
                </div>
                
                {/* Selected Options */}
                {Object.entries(selectedOptions).map(([groupId, optionIds]) => {
                  const group = product.config_groups?.find(g => g.id === groupId);
                  if (!group) return null;
                  
                  const options = Array.isArray(optionIds) ? optionIds : [optionIds];
                  
                  return options
                    .filter(id => id)
                    .map(optionId => {
                      const option = group.options?.find(o => o.id === optionId);
                      if (!option || option.price_delta === 0) return null;
                      
                      return (
                        <div key={optionId} className="flex justify-between text-sm">
                          <span className="text-gray-600">{option.name}</span>
                          <span className={option.price_delta > 0 ? 'text-dark' : 'text-green-600'}>
                            {option.price_delta > 0 ? '+' : ''}{formatCurrency(option.price_delta)}
                          </span>
                        </div>
                      );
                    });
                })}
                
                <hr className="border-gray-200" />
                
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-dark">Total Price</span>
                  <span className="text-accent">{formatCurrency(totalPrice)}</span>
                </div>
              </div>

              {/* Add to Cart */}
              <Button className="w-full" size="lg">
                Add to Cart
              </Button>
            </div>

            {/* Additional Information */}
            <div className="text-caption text-gray-500 space-y-2">
              <p>• Free delivery on orders over ₦500,000</p>
              <p>• Professional installation available</p>
              <p>• 2-year manufacturer warranty</p>
              <p>• 30-day money-back guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}