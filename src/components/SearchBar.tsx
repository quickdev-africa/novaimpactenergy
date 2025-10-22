"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

export function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Handle click outside to close search
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Focus input when search is opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Handle search
  useEffect(() => {
    if (searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results = Object.values(products).filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );

    setSearchResults(results.slice(0, 5)); // Limit to 5 results
  }, [searchQuery]);

  const handleOpenSearch = () => {
    setIsOpen(true);
  };

  const handleCloseSearch = () => {
    setIsOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  return (
    <div ref={searchRef} className="relative">
      <button
        onClick={handleOpenSearch}
        className="apple-nav-item"
        aria-label="Search"
      >
        <Search className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-16 px-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
            <div className="p-4 flex items-center border-b">
              <Search className="w-5 h-5 text-gray-400 mr-2" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search products, stores and support"
                className="flex-1 outline-none text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                onClick={handleCloseSearch}
                className="ml-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto">
              {searchResults.length > 0 ? (
                <div className="p-2">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase px-2 py-1">
                    Products
                  </h3>
                  <ul>
                    {searchResults.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/products/${product.id}`}
                          className="flex items-center p-2 hover:bg-gray-100 rounded-md"
                          onClick={handleCloseSearch}
                        >
                          <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="ml-3">
                            <p className="font-medium text-sm">{product.name}</p>
                            <p className="text-xs text-gray-500">{product.category}</p>
                          </div>
                          <div className="ml-auto">
                            <span className="text-sm font-medium text-[#0071e3]">
                              {product.priceDisplay}
                            </span>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : searchQuery.length > 1 ? (
                <div className="p-6 text-center">
                  <p className="text-gray-500">No results found for "{searchQuery}"</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Try checking your spelling or use more general terms
                  </p>
                </div>
              ) : (
                <div className="p-6 text-center">
                  <p className="text-gray-500">
                    Search for products, stores, and support
                  </p>
                </div>
              )}

              {searchResults.length > 0 && (
                <div className="p-4 border-t">
                  <Link
                    href={`/search?q=${encodeURIComponent(searchQuery)}`}
                    className="text-[#0071e3] text-sm font-medium hover:underline flex items-center justify-center"
                    onClick={handleCloseSearch}
                  >
                    See all results for "{searchQuery}" &gt;
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
