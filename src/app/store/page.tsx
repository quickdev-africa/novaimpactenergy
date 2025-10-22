import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import { categories, products } from "@/data/products";

export default function StorePage() {
  return (
    <main>
      <Navbar />

      {/* Store section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">Store.</h1>
          <p className="text-2xl text-[#1d1d1f] mb-10">The best way to buy the products you love.</p>

          {/* Product Categories */}
          <div className="flex overflow-x-auto pb-4 space-x-10 md:justify-center">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="flex flex-col items-center space-y-2 min-w-[80px]"
              >
                <div className="w-20 h-20 flex items-center justify-center">
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={80}
                    height={80}
                    className="w-auto h-auto"
                  />
                </div>
                <span className="text-xs text-[#1d1d1f]">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products section */}
      <section className="py-8 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Featured Products. <span className="font-normal">Discover our most popular items.</span></h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {Object.values(products).slice(0, 6).map((product) => (
              <div key={product.id} className="product-card group rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="p-6">
                  <h3 className="text-xl font-medium mb-1">{product.name}</h3>
                  <p className="text-sm mb-2">{product.tagline}</p>
                  <p className="text-lg font-medium text-[#0071e3] mb-4">{product.priceDisplay}</p>
                  <Link href={`/products/${product.id}`} className="text-[#0071e3] text-sm font-medium hover:underline">
                    Buy &gt;
                  </Link>
                </div>
                <div className="p-4 relative overflow-hidden">
                  <Link href={`/products/${product.id}`}>
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      width={400}
                      height={300}
                      className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                      priority
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Categories section */}
      <section className="py-8 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Shop by Category. <span className="font-normal">Find exactly what you're looking for.</span></h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="product-card p-6 group rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
              >
                <div className="mb-4">
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={120}
                    height={120}
                    className="w-auto h-auto mx-auto"
                  />
                </div>
                <h3 className="text-lg font-medium text-[#1d1d1f]">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

