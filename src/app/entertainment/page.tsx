import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function EntertainmentPage() {
  return (
    <main>
      <Navbar />

      {/* Entertainment section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">Entertainment.</h1>
          <p className="text-2xl text-[#1d1d1f] mb-10">Discover amazing content and services from Apple.</p>

          {/* Entertainment Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-music-202109?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1630364016000"
                  alt="Apple Music"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Apple Music</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Over 100 million songs. Ad-free and on-demand.</p>
              <Link href="https://music.apple.com" className="text-[#0071e3] text-sm font-medium hover:underline">
                Try it free &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-tv-plus-202109?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1630364016000"
                  alt="Apple TV+"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Apple TV+</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Original stories from the most creative minds in TV and film.</p>
              <Link href="https://tv.apple.com" className="text-[#0071e3] text-sm font-medium hover:underline">
                Try it free &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-arcade-202109?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1630364016000"
                  alt="Apple Arcade"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Apple Arcade</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Over 200 incredibly fun games. No ads. No in-app purchases.</p>
              <Link href="https://arcade.apple.com" className="text-[#0071e3] text-sm font-medium hover:underline">
                Try it free &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-fitness-plus-202109?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1630364016000"
                  alt="Apple Fitness+"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Apple Fitness+</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">The first fitness service powered by Apple Watch.</p>
              <Link href="https://fitness.apple.com" className="text-[#0071e3] text-sm font-medium hover:underline">
                Try it free &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-news-plus-202109?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1630364016000"
                  alt="Apple News+"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Apple News+</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Hundreds of magazines and leading newspapers.</p>
              <Link href="https://news.apple.com" className="text-[#0071e3] text-sm font-medium hover:underline">
                Try it free &gt;
              </Link>
            </div>

            <div className="product-card p-6 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4">
                <Image
                  src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-one-202109?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1630364016000"
                  alt="Apple One"
                  width={200}
                  height={200}
                  className="w-auto h-auto mx-auto"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">Apple One</h3>
              <p className="text-sm text-[#1d1d1f] mb-4">Bundle up to six Apple services. And enjoy more for less.</p>
              <Link href="https://one.apple.com" className="text-[#0071e3] text-sm font-medium hover:underline">
                Try it free &gt;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

