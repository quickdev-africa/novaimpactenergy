import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function CarrierDealsPage() {
  return (
    <main>
      <Navbar />

      {/* Carrier Deals at Apple section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Carrier Deals at Apple</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Get great deals on iPhone and Apple Watch with your favorite carrier. Shop directly at Apple and activate with your carrier.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Participating Carriers</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>EE</li>
            <li>O2</li>
            <li>Vodafone</li>
            <li>Three</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">How to Get a Deal</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Visit an Apple Store or shop online. Choose your new iPhone or Apple Watch, select your carrier, and activate your device. You can also trade in your old device for credit.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

