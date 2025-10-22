"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { products } from "@/data/products";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

export default function CategoryClient({ params }: { params: { category: string } }) {
  // Normalize the category parameter
  const categoryParam = params.category.toLowerCase();

  // Map URL parameter to actual category name
  const categoryMap: Record<string, string> = {
    "mac": "Mac",
    "iphone": "iPhone",
    "ipad": "iPad",
    "watch": "Watch",
    "airpods": "AirPods",
    "accessories": "Accessories"
  };

  const categoryName = categoryMap[categoryParam];

  if (!categoryName) {
    notFound();
    // Return a placeholder to satisfy TypeScript
    return null;
  }

  // Filter products by category
  const categoryProducts = Object.values(products).filter(
    product => product.category === categoryName
  );

  if (categoryProducts.length === 0) {
    notFound();
    // Return a placeholder to satisfy TypeScript
    return null;
  }

  return (
    <main>
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">{categoryName}</h1>
          <p className="text-xl text-[#1d1d1f]">
            {categoryName === "Mac" && "The power to be your best."}
            {categoryName === "iPhone" && "Capture the moment."}
            {categoryName === "iPad" && "Dream it. Draw it. Do it."}
            {categoryName === "Watch" && "A healthy leap ahead."}
            {categoryName === "AirPods" && "Magical connection."}
            {categoryName === "Accessories" && "Designed by Apple."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {categoryProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="product-card group rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="p-6">
                <h3 className="text-xl font-medium mb-1">{product.name}</h3>
                <p className="text-sm mb-2">{product.tagline}</p>
                <p className="text-[#0071e3] text-sm font-medium">From {product.priceDisplay}</p>
              </div>
              <div className="p-4 relative overflow-hidden">
                <Image
                  src={product.images && product.images.length > 0 ? product.images[0] : ""}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>

        {categoryProducts.length === 0 && (
          <div className="text-center py-12">
            <h2 className="text-2xl font-medium mb-2">No products found</h2>
            <p className="text-gray-500">
              We couldn't find any products in this category.
            </p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
