import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function GeniusBarPage() {
  return (
    <main>
      <Navbar />

      {/* Genius Bar section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Genius Bar</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Get hands-on technical support for your Apple products from a Genius. Book an appointment online or through the Apple Store app.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Services Offered</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>Hardware repairs</li>
            <li>Software troubleshooting</li>
            <li>Data recovery assistance</li>
            <li>Product setup and personalization</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Before Your Appointment</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Please back up your device and bring your Apple ID password. If you're bringing an iPhone, iPad, or iPod touch, also bring your Apple ID password.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

