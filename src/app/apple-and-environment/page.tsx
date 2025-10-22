import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AppleAndEnvironmentPage() {
  return (
    <main>
      <Navbar />

      {/* Apple and Environment section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple and the Environment</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple is committed to protecting the planet we share. We’re innovating to make our products and supply chain carbon neutral, design products with recycled and renewable materials, and conserve resources.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Our Commitments</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Carbon Neutrality:** Achieving carbon neutrality across our entire carbon footprint by 2030.</li>
            <li>**Recycled Materials:** Using 100% recycled rare earth elements in all magnets, and 100% recycled tin in solder.</li>
            <li>**Renewable Energy:** Powering all Apple facilities with 100% renewable energy.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">How You Can Help</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Learn about Apple Trade In, recycling programs, and how to responsibly dispose of your old devices.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

