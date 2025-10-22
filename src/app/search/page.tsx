"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { products } from "@/data/products";
import Link from "next/link";
import Image from "next/image";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [categories, setCategories] = useState<Record<string, number>>({});

  useEffect(() => {
    if (query.length < 1) {
      setSearchResults([]);
      setCategories({});
      return;
    }

    const q = query.toLowerCase();
    const results = Object.values(products).filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
    );

    // Count products by category
    const categoryCount: Record<string, number> = {};
    results.forEach((product) => {
      if (categoryCount[product.category]) {
        categoryCount[product.category]++;
      } else {
        categoryCount[product.category] = 1;
      }
    });

    setSearchResults(results);
    setCategories(categoryCount);
  }, [query]);

  return (
    <main>
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-[#1d1d1f]">
            Search results for "{query}"
          </h1>
          <p className="text-gray-500 mt-2">
            {searchResults.length} {searchResults.length === 1 ? "result" : "results"} found
          </p>
        </div>

        {Object.keys(categories).length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-medium mb-4">Filter by category</h2>
            <div className="flex flex-wrap gap-2">
              {Object.entries(categories).map(([category, count]) => (
                <Link
                  key={category}
                  href={`/${category.toLowerCase()}`}
                  className="px-4 py-2 bg-gray-100 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  {category} ({count})
                </Link>
              ))}
            </div>
          </div>
        )}

        {searchResults.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="product-card group rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="p-6">
                  <span className="text-xs text-gray-500 uppercase">{product.category}</span>
                  <h3 className="text-xl font-medium mb-1">{product.name}</h3>
                  <p className="text-sm mb-2 line-clamp-2">{product.tagline}</p>
                  <p className="text-[#0071e3] text-sm font-medium">From {product.priceDisplay}</p>
                </div>
                <div className="p-4 relative overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-2xl font-medium mb-2">No results found</h2>
            <p className="text-gray-500 mb-6">
              We couldn't find any products matching "{query}"
            </p>
            <div className="max-w-md mx-auto">
              <h3 className="text-lg font-medium mb-2">Search tips:</h3>
              <ul className="text-left text-gray-600 space-y-2">
                <li>• Check your spelling</li>
                <li>• Try more general keywords</li>
                <li>• Try different keywords</li>
                <li>• Browse our categories instead</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
