'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types/database';
import { fetchAllProducts } from '@/lib/supabase-queries';
import { formatCurrency } from '@/lib/utils';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const { data, error } = await fetchAllProducts();
      
      if (data) {
        setProducts(data);
      }
      
      setLoading(false);
    };

    loadProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-light-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container-max section-padding py-8">
          <h1 className="text-display text-dark">Solar Inverters</h1>
          <p className="text-body text-gray-600 mt-4 max-w-2xl">
            Discover our range of high-performance solar inverters designed for residential, 
            commercial, and industrial applications.
          </p>
        </div>
      </header>

      {/* Products Grid */}
      <div className="container-max section-padding py-12">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">⚡</div>
            <h2 className="text-headline text-dark mb-4">No Products Available</h2>
            <p className="text-body text-gray-600 mb-8">
              We're working on adding new products. Please check back soon!
            </p>
            <Link 
              href="/"
              className="inline-flex items-center px-6 py-3 bg-accent text-white rounded-full hover:bg-accent/90 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link 
                key={product.id} 
                href={`/products/${product.slug}`}
                className="group block"
              >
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
                    <h3 className="text-headline text-dark mb-2 group-hover:text-accent transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-body text-gray-600 mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-caption text-gray-500">Starting from</span>
                        <div className="text-xl font-bold text-dark">
                          {formatCurrency(product.base_price)}
                        </div>
                      </div>
                      <div className="text-accent font-medium">
                        Configure →
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}