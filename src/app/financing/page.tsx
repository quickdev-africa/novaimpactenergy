import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function FinancingPage() {
  return (
    <main>
      <Navbar />

      {/* Financing section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Financing Options</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple offers various financing options to help you get the products you love. Explore our flexible payment plans and find the one that's right for you.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">0% APR Financing</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Enjoy 0% APR financing for 12 months on eligible Apple products. Limited time offer.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Apple Card Monthly Installments</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Pay for your new iPhone, iPad, Mac, Apple Watch, or other eligible Apple products over 6, 12, or 24 months with 0% APR when you choose Apple Card Monthly Installments.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Carrier Financing</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Many carriers offer financing options for iPhone and Apple Watch. Check with your carrier for details.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

