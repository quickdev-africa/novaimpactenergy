import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function CertifiedRefurbishedPage() {
  return (
    <main>
      <Navbar />

      {/* Certified Refurbished section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Certified Refurbished</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple Certified Refurbished products are pre-owned Apple products that undergo a rigorous refurbishment process prior to being offered for sale. They are backed by Apple’s one-year limited warranty.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">What to Expect</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>Full functional testing, where applicable.</li>
            <li>Replacement of any defective parts identified in testing.</li>
            <li>Thorough cleaning of the unit and inspection for any cosmetic damage.</li>
            <li>Repackaging (including appropriate manuals, cables, new boxes, etc.).</li>
            <li>A new serial number.</li>
            <li>The original operating system or a more recent version.</li>
            <li>Refurbishment procedures are based on the same technical guidelines as Apple’s Finished Goods.</li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}

