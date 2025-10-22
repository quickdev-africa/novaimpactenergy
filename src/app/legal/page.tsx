import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function LegalPage() {
  return (
    <main>
      <Navbar />

      {/* Legal section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Legal</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">This page contains important legal information regarding the use of Apple's website and services.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Copyright</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">All content on this site, including text, graphics, logos, and images, is the property of Apple Inc. or its content suppliers and is protected by international copyright laws.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Trademarks</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple, the Apple logo, iPhone, iPad, Mac, and other Apple product names are trademarks of Apple Inc., registered in the U.S. and other countries.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Patents</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">One or more patents may apply to this site and to the features and services accessible via the site.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">License Disclaimer</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Nothing contained on this site should be construed as granting, by implication, estoppel, or otherwise, any license or right to use any trademark displayed on this site without the written permission of Apple or such third party that may own the trademarks displayed on this site.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

