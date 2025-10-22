import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AppleTradeInPage() {
  return (
    <main>
      <Navbar />

      {/* Apple Trade In section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple Trade In</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Trade in your eligible device for credit toward a new one, or get an Apple Gift Card. It’s good for you and the planet.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">How it Works</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Online:** Answer a few questions about your device. We’ll give you an estimated trade-in value. Then we’ll send you a prepaid trade-in kit.</li>
            <li>**In-store:** Bring your device to an Apple Store. A Specialist will inspect it and give you an instant credit toward a new purchase or an Apple Gift Card.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">What devices are eligible?</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">You can trade in iPhone, iPad, Mac, Apple Watch, and Android devices.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

