import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { categories, helpOptions, storeFeatures, products } from "@/data/products";

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* Store section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">Nova Impact Energy.</h1>
          <p className="text-2xl text-[#1d1d1f] mb-10">Premium solar solutions for a sustainable future.</p>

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

      {/* Latest Products section */}
      <section className="py-8 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Latest innovations. <span className="font-normal">Discover cutting-edge solar technology.</span></h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {latestProducts.map((product) => (
              <div key={product.name} className="product-card group rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="p-6">
                  <h3 className="text-xl font-medium mb-1">{product.name}</h3>
                  <p className="text-sm mb-2">{product.tagline}</p>
                  <Link href={product.href} className="text-[#0071e3] text-sm font-medium hover:underline">
                    {product.linkText} &gt;
                  </Link>
                </div>
                <div className="p-4 relative overflow-hidden">
                  <Link href={product.href}>
                    <Image
                      src={product.image}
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

      {/* Help section */}
      <section className="py-8 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Help is here. <span className="font-normal">Whenever and however you need it.</span></h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="product-card p-6 group">
              <div className="mb-20">
                <h3 className="text-xl font-medium mb-2">Shop one-on-one with a Specialist in-store.</h3>
                <p className="text-sm text-[#1d1d1f]">Book a free appointment to get answers to your questions and personalised shopping help.</p>
              </div>
              <div className="mt-4">
                <Image
                  src="/images/shop-with-specialist.jpg"
                  alt="Shop with Specialist"
                  width={120}
                  height={120}
                  className="w-auto h-auto"
                />
                <Link href="/shop-with-specialist" className="text-[#0071e3] text-sm font-medium hover:underline">
                  Book a shopping session &gt;
                </Link>
              </div>
            </div>
            <div className="product-card p-6 group">
              <div className="mb-20">
                <h3 className="text-xl font-medium mb-2">Join free sessions at your Apple Store.</h3>
                <p className="text-sm text-[#1d1d1f]">Learn about your device and get help from Apple Creatives at Today at Apple.</p>
              </div>
              <div className="mt-4">
                <Image
                  src="/images/today-at-apple.jpg"
                  alt="Today at Apple"
                  width={120}
                  height={120}
                  className="w-auto h-auto"
                />
                <Link href="/today-at-apple" className="text-[#0071e3] text-sm font-medium hover:underline">
                  Sign up &gt;
                </Link>
              </div>
            </div>
            <div className="product-card p-6 group">
              <div className="mb-20">
                <h3 className="text-xl font-medium mb-2">Set up your new device from a Specialist.</h3>
                <p className="text-sm text-[#1d1d1f]">Book a free online session to learn the basics and get set up.</p>
              </div>
              <div className="mt-4">
                <Image
                  src="/images/setup-device.jpg"
                  alt="Setup Device"
                  width={120}
                  height={120}
                  className="w-auto h-auto"
                />
                <Link href="/setup-device" className="text-[#0071e3] text-sm font-medium hover:underline">
                  Book a session &gt;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apple Store Difference section */}
      <section className="py-8 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">The Apple Store difference. <span className="font-normal">Even more reasons to shop with us.</span></h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
            {storeFeatures.map((feature) => (
              <div key={feature.title} className="product-card p-6 group rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="mb-4 text-2xl">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-medium mb-2">{feature.title}</h3>
                <p className="text-sm text-[#1d1d1f] mb-4">{feature.description}</p>
                {feature.linkText && (
                  <Link href={feature.href || "/"} className="text-[#0071e3] text-sm font-medium hover:underline">
                    {feature.linkText} &gt;
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessories section */}
      <section className="py-8 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Accessories. <span className="font-normal">Essentials that pair perfectly with your favourite devices.</span></h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <h3 className="text-xl font-medium mb-2">In with the new.</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">The accessories you love, designed for the products you treasure.</p>
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="bg-[#f5f5f7] rounded-xl p-2 aspect-square flex items-center justify-center">
                  <Image
                    src="/images/apple-store/in-with-new.jpg"
                    alt="iPhone Case"
                    width={64}
                    height={64}
                    className="h-16 w-16 object-contain"
                  />
                </div>
                <div className="bg-[#f5f5f7] rounded-xl p-2 aspect-square flex items-center justify-center">
                  <Image
                    src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQPJ3?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1673374526536"
                    alt="AirTag"
                    width={64}
                    height={64}
                    className="h-16 w-16 object-contain"
                  />
                </div>
                <div className="bg-[#f5f5f7] rounded-xl p-2 aspect-square flex items-center justify-center">
                  <Image
                    src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1660803972361"
                    alt="Apple Watch Band"
                    width={64}
                    height={64}
                    className="h-16 w-16 object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <h3 className="text-xl font-medium mb-2">Loud and clear.</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Unparalleled choices for rich, high-quality sound.</p>
              <div className="mt-4">
                <Image
                  src="/images/apple-store/airpods-pro.jpg"
                  alt="AirPods Pro"
                  width={200}
                  height={150}
                  className="w-auto h-auto mx-auto"
                />
              </div>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <h3 className="text-xl font-medium mb-2">Get 3 months of Apple Music free.</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Included with the purchase of selected audio devices.*</p>
              <div className="mt-4">
                <Image
                  src="/images/apple-music-free.jpg"
                  alt="Apple Music"
                  width={200}
                  height={150}
                  className="w-auto h-auto mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

// Featured products for the Latest Products section
const latestProducts = [
  {
    id: "itel-battery-pro",
    name: products.find(p => p.id === "itel-battery-pro")?.name || "Itel PowerBank Pro",
    tagline: products.find(p => p.id === "itel-battery-pro")?.tagline || "The ultimate energy storage.",
    image: products.find(p => p.id === "itel-battery-pro")?.images?.[0] || "/images/iphone-16-pro.jpg",
    href: `/products/itel-battery-pro`,
    linkText: "Shop Now",
  },
  {
    id: "itel-inverter-3k",
    name: products.find(p => p.id === "itel-inverter-3k")?.name || "Itel Power Pro 3K",
    tagline: products.find(p => p.id === "itel-inverter-3k")?.tagline || "Pure sine wave. Exceptionally efficient.",
    image: products.find(p => p.id === "itel-inverter-3k")?.images?.[0] || "/images/macbook-air-m3.jpg",
    href: `/products/itel-inverter-3k`,
    linkText: "Shop Now",
  },
  {
    id: "itel-solar-panel-bifacial",
    name: products.find(p => p.id === "itel-solar-panel-bifacial")?.name || "Itel Solar Bifacial Pro",
    tagline: products.find(p => p.id === "itel-solar-panel-bifacial")?.tagline || "Dual-sided power generation.",
    image: products.find(p => p.id === "itel-solar-panel-bifacial")?.images?.[0] || "/images/apple-store/ipad-pro-1.jpg",
    href: `/products/itel-solar-panel-bifacial`,
    linkText: "Shop Now",
  }
];
