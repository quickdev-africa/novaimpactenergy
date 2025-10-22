import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ShopForUniversityPage() {
  return (
    <main>
      <Navbar />

      {/* Shop for University section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Shop for University</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Special pricing for university students, faculty, and staff. Get the Apple products you need for your studies and work.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Eligible Products</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>MacBook Air, MacBook Pro, iMac, Mac mini</li>
            <li>iPad Air, iPad Pro, iPad mini</li>
            <li>Apple Pencil, Smart Keyboard Folio</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">How to Shop</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Verify your eligibility through UNiDAYS or by contacting your university's IT department for institutional purchases.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

