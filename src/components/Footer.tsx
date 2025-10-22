import Link from "next/link";

const footerLinks = [
  {
    title: "Shop and Learn",
    links: [
      { text: "Store", href: "/store" },
      { text: "Mac", href: "/mac" },
      { text: "iPad", href: "/ipad" },
      { text: "iPhone", href: "/iphone" },
      { text: "Watch", href: "/watch" },
      { text: "Apple Vision Pro", href: "/vision-pro" },
      { text: "AirPods", href: "/airpods" },
      { text: "TV & Home", href: "/tv-home" },
      { text: "AirTag", href: "/airtag" },
      { text: "Accessories", href: "/accessories" },
      { text: "Gift Cards", href: "/gift-cards" },
    ],
  },
  {
    title: "Services",
    links: [
      { text: "Apple Music", href: "/apple-music" },
      { text: "Apple TV+", href: "/apple-tv-plus" },
      { text: "Apple Fitness+", href: "/fitness-plus" },
      { text: "Apple News+", href: "/news-plus" },
      { text: "Apple Arcade", href: "/apple-arcade" },
      { text: "iCloud", href: "/icloud" },
      { text: "Apple One", href: "/apple-one" },
      { text: "Apple Books", href: "/apple-books" },
      { text: "Apple Podcasts", href: "/apple-podcasts" },
      { text: "App Store", href: "/app-store" },
    ],
  },
  {
    title: "Apple Store",
    links: [
      { text: "Find a Store", href: "/find-store" },
      { text: "Genius Bar", href: "/genius-bar" },
      { text: "Today at Apple", href: "/today-at-apple" },
      { text: "Apple Camp", href: "/apple-camp" },
      { text: "Apple Store App", href: "/apple-store-app" },
      { text: "Certified Refurbished", href: "/certified-refurbished" },
      { text: "Apple Trade In", href: "/trade-in" },
      { text: "Financing", href: "/financing" },
      { text: "Carrier Deals at Apple", href: "/carrier-deals" },
      { text: "Order Status", href: "/order-status" },
      { text: "Shopping Help", href: "/shopping-help" },
    ],
  },
  {
    title: "For Business",
    links: [
      { text: "Apple and Business", href: "/business" },
      { text: "Shop for Business", href: "/business-shop" },
    ],
  },
  {
    title: "For Education",
    links: [
      { text: "Apple and Education", href: "/education" },
      { text: "Shop for University", href: "/education-shop" },
    ],
  },
  {
    title: "For Healthcare",
    links: [
      { text: "Apple in Healthcare", href: "/healthcare" },
      { text: "Health on Apple Watch", href: "/healthcare-watch" },
    ],
  },
  {
    title: "Apple Values",
    links: [
      { text: "Accessibility", href: "/accessibility" },
      { text: "Environment", href: "/environment" },
      { text: "Privacy", href: "/privacy" },
      { text: "Supplier Responsibility", href: "/supplier-responsibility" },
    ],
  },
  {
    title: "About Apple",
    links: [
      { text: "Newsroom", href: "/newsroom" },
      { text: "Apple Leadership", href: "/leadership" },
      { text: "Career Opportunities", href: "/careers" },
      { text: "Investors", href: "/investors" },
      { text: "Ethics & Compliance", href: "/ethics" },
      { text: "Events", href: "/events" },
      { text: "Contact Apple", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#f5f5f7] py-8 px-6 text-[#86868b] text-sm">
      <div className="max-w-6xl mx-auto">
        <div className="border-b border-[#d2d2d7] pb-5 mb-5">
          <p className="text-xs leading-relaxed">
            * No-Cost finance available for purchases over £99. Representative example: £999, with a £0 deposit,
            paid over 12 monthly instalments at 0% APR. Total cost of credit £0. Representative 0% APR. Monthly payment
            shown in checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {footerLinks.map((section) => (
            <div key={section.title} className="mb-4">
              <h3 className="font-semibold text-xs text-[#1d1d1f] mb-2">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.text}>
                    <Link href={link.href} className="text-xs hover:underline hover:text-[#424245]">
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#d2d2d7] pt-5 mt-5 text-xs">
          <p className="mb-3">
            More ways to shop: <Link href="/find-store" className="text-[#0066cc] hover:underline">Find an Apple Store</Link> or <Link href="/other-retailers" className="text-[#0066cc] hover:underline">other retailer</Link> near you. Or call 0800 048 0408.
          </p>

          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-4">
              <p>&copy; {new Date().getFullYear()} Apple Inc. All rights reserved.</p>
              <div className="flex items-center space-x-4">
                <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
                <Link href="/terms-of-use" className="hover:underline">Terms of Use</Link>
                <Link href="/sales-policy" className="hover:underline">Sales Policy</Link>
                <Link href="/legal" className="hover:underline">Legal</Link>
                <Link href="/sitemap" className="hover:underline">Sitemap</Link>
              </div>
            </div>
            <p>United Kingdom</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
