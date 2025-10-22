import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

export default function AppleTV4KProductPage() {
  const product = products["apple-tv-4k"];

  if (!product) {
    return (
      <main>
        <Navbar />
        <section className="pt-8 pb-4 px-6 md:px-12 text-center">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Product Not Found</h1>
          <p className="text-xl text-[#1d1d1f] mb-8">The Apple TV 4K product you are looking for does not exist.</p>
          <Link href="/store" className="text-[#0071e3] text-lg font-medium hover:underline">
            Back to Store &gt;
          </Link>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      {/* Product Detail section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image Gallery */}
          <div className="flex flex-col items-center">
            <Image
              src={product.images[0]}
              alt={product.name}
              width={600}
              height={450}
              className="w-full h-auto object-contain mb-4"
              priority
            />
            <div className="flex space-x-2">
              {product.images.map((img, index) => (
                <button key={index} className="w-20 h-20 border border-gray-300 rounded-lg overflow-hidden">
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div>
            <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">{product.name}</h1>
            <p className="text-2xl text-[#1d1d1f] mb-4">{product.tagline}</p>
            <p className="text-lg text-[#1d1d1f] mb-6">{product.description}</p>
            <p className="text-3xl font-bold text-[#1d1d1f] mb-8">{product.priceDisplay}</p>

            <button className="bg-[#0071e3] text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-[#005bb5] transition-colors duration-300">
              Add to Bag
            </button>
            <Link href="#" className="text-[#0071e3] text-sm font-medium hover:underline block mt-4">
              Learn more
            </Link>

            {/* Key Features */}
            <div className="mt-10">
              <h2 className="text-2xl font-medium text-[#1d1d1f] mb-4">Key Features</h2>
              <ul className="list-disc list-inside space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="text-[#1d1d1f]">{feature}</li>
                ))}
              </ul>
            </div>

            {/* Technical Specifications */}
            <div className="mt-10">
              <h2 className="text-2xl font-medium text-[#1d1d1f] mb-4">Technical Specifications</h2>
              <ul className="space-y-2">
                {Object.entries(product.specifications).map(([key, value], index) => (
                  <li key={index} className="text-[#1d1d1f]">
                    <span className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span> {value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* You might also like section */}
      <section className="py-8 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-4">You might also like</h2>
          {/* Add related products here */}
        </div>
      </section>

      <Footer />
    </main>
  );
}

