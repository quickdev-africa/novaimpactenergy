"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";

// Add breadcrumb component
const Breadcrumb = ({ product }: { product: any }) => {
  return (
    <nav className="flex py-4 text-sm">
      <ol className="flex items-center space-x-1">
        <li>
          <Link href="/" className="text-gray-500 hover:text-gray-700">
            Home
          </Link>
        </li>
        <li className="flex items-center">
          <span className="mx-1 text-gray-400">/</span>
          <Link href={`/${product.category.toLowerCase()}`} className="text-gray-500 hover:text-gray-700">
            {product.category}
          </Link>
        </li>
        <li className="flex items-center">
          <span className="mx-1 text-gray-400">/</span>
          <span className="text-gray-900">{product.name}</span>
        </li>
      </ol>
    </nav>
  );
};

export default function ProductClient({ params }: { params: { id: string } }) {
  const { addToCart } = useCart();
  const product = products[params.id as keyof typeof products];

  // Handle case where product doesn't exist
  if (!product) {
    notFound();
    // Return a placeholder to satisfy TypeScript
    return null;
  }

  // Initialize state with safe defaults
  const [selectedColor, setSelectedColor] = useState(product.colors && product.colors.length > 0 ? product.colors[0] : "");
  const [selectedStorage, setSelectedStorage] = useState(product.storage && product.storage.length > 0 ? product.storage[0] : "");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color: selectedColor,
      storage: selectedStorage,
    });
  };

  return (
    <main>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb product={product} />
        {/* Product Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">{product.name}</h1>
          <p className="text-xl text-[#1d1d1f]">{product.tagline}</p>
        </div>

        {/* Product Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="flex flex-col items-center">
            <div className="relative mb-4 rounded-lg overflow-hidden">
              <Image
                src={product.images && product.images.length > currentImageIndex ? product.images[currentImageIndex] : ""}
                alt={product.name}
                width={500}
                height={500}
                className="object-contain w-full h-[400px]"
              />
            </div>
            {/* Thumbnail navigation */}
            <div className="flex space-x-2">
              {product.images && product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-16 h-16 rounded-md overflow-hidden border-2 ${
                    currentImageIndex === index ? 'border-[#0071e3]' : 'border-transparent'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <p className="text-[#1d1d1f] text-lg leading-relaxed">{product.description}</p>

            <div>
              <p className="text-3xl font-semibold text-[#1d1d1f] mb-4">From {product.priceDisplay}</p>
              <button
                onClick={handleAddToCart}
                className="apple-button py-3 px-6 text-base w-full md:w-auto flex items-center justify-center space-x-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z" />
                </svg>
                <span>Add to Bag</span>
              </button>
              <Link
                href="#"
                className="apple-button-secondary py-3 px-6 text-base mt-3 w-full md:w-auto inline-block text-center"
              >
                Learn more
              </Link>
            </div>

            {/* Colors */}
            <div className="mt-6">
              <h3 className="text-md font-medium mb-3">Choose your finish</h3>
              <div className="flex flex-wrap gap-3">
                {product.colors && product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`border rounded-full px-4 py-2 text-sm ${
                      selectedColor === color
                        ? 'border-[#0071e3] text-[#0071e3]'
                        : 'border-gray-300 hover:border-[#0071e3]'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Storage */}
            <div className="mt-6">
              <h3 className="text-md font-medium mb-3">Choose your storage</h3>
              <div className="flex flex-wrap gap-3">
                {product.storage && product.storage.map((storage) => (
                  <button
                    key={storage}
                    onClick={() => setSelectedStorage(storage)}
                    className={`border rounded-full px-4 py-2 text-sm ${
                      selectedStorage === storage
                        ? 'border-[#0071e3] text-[#0071e3]'
                        : 'border-gray-300 hover:border-[#0071e3]'
                    }`}
                  >
                    {storage}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-6">Key Features</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.features && product.features.map((feature) => (
              <li key={feature} className="flex items-start">
                <div className="bg-[#0071e3] rounded-full h-5 w-5 flex items-center justify-center text-white mr-3 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-[#1d1d1f]">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technical Specifications */}
        <div>
          <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-6">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="border-b border-gray-200 pb-3">
                <p className="font-medium text-[#1d1d1f] capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                <p className="text-[#86868b]">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Product Recommendations */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-6">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.values(products)
              .filter(p => p.id !== product.id && p.category === product.category)
              .slice(0, 3)
              .map(relatedProduct => (
                <Link href={`/products/${relatedProduct.id}`} key={relatedProduct.id} className="product-card group rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="p-6">
                    <h3 className="text-xl font-medium mb-1">{relatedProduct.name}</h3>
                    <p className="text-sm mb-2">{relatedProduct.tagline}</p>
                    <p className="text-[#0071e3] text-sm font-medium">From {relatedProduct.priceDisplay}</p>
                  </div>
                  <div className="p-4 overflow-hidden">
                    <Image
                      src={relatedProduct.images && relatedProduct.images.length > 0 ? relatedProduct.images[0] : ""}
                      alt={relatedProduct.name}
                      width={300}
                      height={300}
                      className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </Link>
              ))
            }
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
