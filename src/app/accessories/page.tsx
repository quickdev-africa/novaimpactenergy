import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function AccessoriesPage() {
  return (
    <main>
      <Navbar />

      {/* Accessories section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">Accessories.</h1>
          <p className="text-2xl text-[#1d1d1f] mb-10">Essentials that pair perfectly with your favourite devices.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="/images/airtag.jpg"
                  alt="AirTag"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">AirTag</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Lose your knack for losing things.</p>
              <p className="text-lg font-medium text-[#0071e3] mb-4">£35</p>
              <Link href="/products/airtag" className="text-[#0071e3] text-sm font-medium hover:underline">
                Buy &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="/images/apple-watch-bands.jpg"
                  alt="Apple Watch Band"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Apple Watch Bands</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Express your style with a variety of bands.</p>
              <p className="text-lg font-medium text-[#0071e3] mb-4">From £49</p>
              <Link href="/products/watch-bands" className="text-[#0071e3] text-sm font-medium hover:underline">
                Shop &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="/images/iphone-cases.jpg"
                  alt="iPhone Cases"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">iPhone Cases</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Protect your iPhone with style.</p>
              <p className="text-lg font-medium text-[#0071e3] mb-4">From £49</p>
              <Link href="/products/iphone-cases" className="text-[#0071e3] text-sm font-medium hover:underline">
                Shop &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="/images/magic-keyboard.jpg"
                  alt="Magic Keyboard"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Magic Keyboard</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">The perfect companion for iPad Pro.</p>
              <p className="text-lg font-medium text-[#0071e3] mb-4">From £299</p>
              <Link href="/products/magic-keyboard" className="text-[#0071e3] text-sm font-medium hover:underline">
                Buy &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="/images/apple-pencil.jpg"
                  alt="Apple Pencil"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Apple Pencil</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Dream it up. Jot it down.</p>
              <p className="text-lg font-medium text-[#0071e3] mb-4">From £119</p>
              <Link href="/products/apple-pencil" className="text-[#0071e3] text-sm font-medium hover:underline">
                Buy &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="/images/magsafe-charger.jpg"
                  alt="MagSafe Charger"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">MagSafe Charger</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Wireless charging made effortless.</p>
              <p className="text-lg font-medium text-[#0071e3] mb-4">£39</p>
              <Link href="/products/magsafe-charger" className="text-[#0071e3] text-sm font-medium hover:underline">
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

