import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function VisionPage() {
  return (
    <main>
      <Navbar />

      {/* Vision section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">Apple Vision Pro.</h1>
          <p className="text-2xl text-[#1d1d1f] mb-10">The era of spatial computing is here.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-vision-pro-202401?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1701193619685"
                  alt="Apple Vision Pro"
                  width={400}
                  height={300}
                  className="w-full h-auto object-contain"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Apple Vision Pro</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">A revolutionary spatial computer that seamlessly blends digital content with your physical world.</p>
              <Link href="#" className="text-[#0071e3] text-sm font-medium hover:underline">
                Learn more &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-vision-pro-features-202401?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1701193619685"
                  alt="Features"
                  width={400}
                  height={300}
                  className="w-full h-auto object-contain"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Key Features</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Explore the groundbreaking technologies and experiences of Vision Pro.</p>
              <Link href="#" className="text-[#0071e3] text-sm font-medium hover:underline">
                Discover &gt;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

