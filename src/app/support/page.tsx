import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function SupportPage() {
  return (
    <main>
      <Navbar />

      {/* Support section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">Apple Support.</h1>
          <p className="text-2xl text-[#1d1d1f] mb-10">Get help with your Apple products and services.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4 text-2xl">
                🔧
              </div>
              <h3 className="text-xl font-medium mb-2">Get Support</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Find answers to your questions and get help with your Apple products.</p>
              <Link href="https://support.apple.com" className="text-[#0071e3] text-sm font-medium hover:underline">
                Get help &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4 text-2xl">
                📞
              </div>
              <h3 className="text-xl font-medium mb-2">Contact Apple</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Speak with an Apple specialist about your products and services.</p>
              <Link href="https://getsupport.apple.com" className="text-[#0071e3] text-sm font-medium hover:underline">
                Contact us &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4 text-2xl">
                🏪
              </div>
              <h3 className="text-xl font-medium mb-2">Find a Store</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Visit an Apple Store near you for hands-on support and service.</p>
              <Link href="https://www.apple.com/uk/retail/" className="text-[#0071e3] text-sm font-medium hover:underline">
                Find locations &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4 text-2xl">
                🛠️
              </div>
              <h3 className="text-xl font-medium mb-2">Repair Services</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Get your Apple products repaired by certified technicians.</p>
              <Link href="https://support.apple.com/repair" className="text-[#0071e3] text-sm font-medium hover:underline">
                Learn more &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4 text-2xl">
                📚
              </div>
              <h3 className="text-xl font-medium mb-2">User Guides</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Learn how to use your Apple products with detailed guides and tutorials.</p>
              <Link href="https://support.apple.com/guide/" className="text-[#0071e3] text-sm font-medium hover:underline">
                Browse guides &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4 text-2xl">
                💬
              </div>
              <h3 className="text-xl font-medium mb-2">Community</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Connect with other Apple users and get answers from the community.</p>
              <Link href="https://discussions.apple.com" className="text-[#0071e3] text-sm font-medium hover:underline">
                Join discussions &gt;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

