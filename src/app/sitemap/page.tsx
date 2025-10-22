import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function SitemapPage() {
  return (
    <main>
      <Navbar />

      {/* Sitemap section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Sitemap</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Explore all pages on the Apple Store website.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div>
              <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Shop and Learn</h2>
              <ul>
                <li><Link href="/store" className="text-[#0071e3] hover:underline">Store</Link></li>
                <li><Link href="/mac" className="text-[#0071e3] hover:underline">Mac</Link></li>
                <li><Link href="/ipad" className="text-[#0071e3] hover:underline">iPad</Link></li>
                <li><Link href="/iphone" className="text-[#0071e3] hover:underline">iPhone</Link></li>
                <li><Link href="/watch" className="text-[#0071e3] hover:underline">Watch</Link></li>
                <li><Link href="/vision" className="text-[#0071e3] hover:underline">Vision</Link></li>
                <li><Link href="/airpods" className="text-[#0071e3] hover:underline">AirPods</Link></li>
                <li><Link href="/tv-home" className="text-[#0071e3] hover:underline">TV & Home</Link></li>
                <li><Link href="/airtag" className="text-[#0071e3] hover:underline">AirTag</Link></li>
                <li><Link href="/accessories" className="text-[#0071e3] hover:underline">Accessories</Link></li>
                <li><Link href="/gift-cards" className="text-[#0071e3] hover:underline">Gift Cards</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Services</h2>
              <ul>
                <li><Link href="/entertainment" className="text-[#0071e3] hover:underline">Apple Music</Link></li>
                <li><Link href="/entertainment" className="text-[#0071e3] hover:underline">Apple TV+</Link></li>
                <li><Link href="/entertainment" className="text-[#0071e3] hover:underline">Apple Fitness+</Link></li>
                <li><Link href="/entertainment" className="text-[#0071e3] hover:underline">Apple News+</Link></li>
                <li><Link href="/entertainment" className="text-[#0071e3] hover:underline">Apple Arcade</Link></li>
                <li><Link href="/icloud" className="text-[#0071e3] hover:underline">iCloud</Link></li>
                <li><Link href="/entertainment" className="text-[#0071e3] hover:underline">Apple One</Link></li>
                <li><Link href="/apple-books" className="text-[#0071e3] hover:underline">Apple Books</Link></li>
                <li><Link href="/apple-podcasts" className="text-[#0071e3] hover:underline">Apple Podcasts</Link></li>
                <li><Link href="/app-store" className="text-[#0071e3] hover:underline">App Store</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Apple Store</h2>
              <ul>
                <li><Link href="/find-a-store" className="text-[#0071e3] hover:underline">Find a Store</Link></li>
                <li><Link href="/genius-bar" className="text-[#0071e3] hover:underline">Genius Bar</Link></li>
                <li><Link href="/today-at-apple" className="text-[#0071e3] hover:underline">Today at Apple</Link></li>
                <li><Link href="/apple-camp" className="text-[#0071e3] hover:underline">Apple Camp</Link></li>
                <li><Link href="/apple-store-app" className="text-[#0071e3] hover:underline">Apple Store App</Link></li>
                <li><Link href="/certified-refurbished" className="text-[#0071e3] hover:underline">Certified Refurbished</Link></li>
                <li><Link href="/apple-trade-in" className="text-[#0071e3] hover:underline">Apple Trade In</Link></li>
                <li><Link href="/financing" className="text-[#0071e3] hover:underline">Financing</Link></li>
                <li><Link href="/carrier-deals-at-apple" className="text-[#0071e3] hover:underline">Carrier Deals at Apple</Link></li>
                <li><Link href="/order-status" className="text-[#0071e3] hover:underline">Order Status</Link></li>
                <li><Link href="/shopping-help" className="text-[#0071e3] hover:underline">Shopping Help</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">For Business</h2>
              <ul>
                <li><Link href="/apple-and-business" className="text-[#0071e3] hover:underline">Apple and Business</Link></li>
                <li><Link href="/shop-for-business" className="text-[#0071e3] hover:underline">Shop for Business</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">For Education</h2>
              <ul>
                <li><Link href="/apple-and-education" className="text-[#0071e3] hover:underline">Apple and Education</Link></li>
                <li><Link href="/shop-for-university" className="text-[#0071e3] hover:underline">Shop for University</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">For Healthcare</h2>
              <ul>
                <li><Link href="/apple-in-healthcare" className="text-[#0071e3] hover:underline">Apple in Healthcare</Link></li>
                <li><Link href="/health-on-apple-watch" className="text-[#0071e3] hover:underline">Health on Apple Watch</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Apple Values</h2>
              <ul>
                <li><Link href="/accessibility" className="text-[#0071e3] hover:underline">Accessibility</Link></li>
                <li><Link href="/environment" className="text-[#0071e3] hover:underline">Environment</Link></li>
                <li><Link href="/privacy" className="text-[#0071e3] hover:underline">Privacy</Link></li>
                <li><Link href="/supplier-responsibility" className="text-[#0071e3] hover:underline">Supplier Responsibility</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">About Apple</h2>
              <ul>
                <li><Link href="/newsroom" className="text-[#0071e3] hover:underline">Newsroom</Link></li>
                <li><Link href="/apple-leadership" className="text-[#0071e3] hover:underline">Apple Leadership</Link></li>
                <li><Link href="/career-opportunities" className="text-[#0071e3] hover:underline">Career Opportunities</Link></li>
                <li><Link href="/investors" className="text-[#0071e3] hover:underline">Investors</Link></li>
                <li><Link href="/ethics-compliance" className="text-[#0071e3] hover:underline">Ethics & Compliance</Link></li>
                <li><Link href="/events" className="text-[#0071e3] hover:underline">Events</Link></li>
                <li><Link href="/contact-apple" className="text-[#0071e3] hover:underline">Contact Apple</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

