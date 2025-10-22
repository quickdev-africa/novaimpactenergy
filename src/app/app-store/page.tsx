import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AppStorePage() {
  return (
    <main>
      <Navbar />

      {/* App Store section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">App Store</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Millions of apps. All at your fingertips.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Discover Apps</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Explore a world of apps for iPhone, iPad, Mac, Apple Watch, and Apple TV. Find new games, productivity tools, creative apps, and more.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">App Store Features</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>Curated collections and editorial stories</li>
            <li>App of the Day and Game of the Day</li>
            <li>In-app purchases and subscriptions</li>
            <li>Customer reviews and ratings</li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}

