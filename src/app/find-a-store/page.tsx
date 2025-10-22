import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function FindAStorePage() {
  return (
    <main>
      <Navbar />

      {/* Find a Store section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Find an Apple Store</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Visit an Apple Store near you for hands-on support and service, workshops, and more.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Store Locator</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Use our store locator to find the nearest Apple Store, check opening hours, and book appointments.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Services Available</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>Genius Bar support</li>
            <li>Today at Apple sessions</li>
            <li>Product demonstrations</li>
            <li>Personalised shopping assistance</li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}

