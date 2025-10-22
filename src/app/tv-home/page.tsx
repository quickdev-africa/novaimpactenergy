import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function TVHomePage() {
  return (
    <main>
      <Navbar />

      {/* TV & Home section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">TV & Home.</h1>
          <p className="text-2xl text-[#1d1d1f] mb-10">Entertainment and smart home, elevated.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-tv-4k-hero-select-202210?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1664896361408"
                  alt="Apple TV 4K"
                  width={400}
                  height={300}
                  className="w-full h-auto object-contain"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Apple TV 4K</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">The Apple experience you love. Now on the big screen.</p>
              <p className="text-lg font-medium text-[#0071e3] mb-4">From £149</p>
              <Link href="/products/apple-tv-4k" className="text-[#0071e3] text-sm font-medium hover:underline">
                Buy &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/homepod-select-midnight-202210?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1670557210097"
                  alt="HomePod"
                  width={400}
                  height={300}
                  className="w-full h-auto object-contain"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">HomePod</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Profound sound. Intelligent assistant. Smart home hub.</p>
              <p className="text-lg font-medium text-[#0071e3] mb-4">From £299</p>
              <Link href="/products/homepod" className="text-[#0071e3] text-sm font-medium hover:underline">
                Buy &gt;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

