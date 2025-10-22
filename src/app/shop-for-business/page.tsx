import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ShopForBusinessPage() {
  return (
    <main>
      <Navbar />

      {/* Shop for Business section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Shop for Business</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Find the best Apple products and solutions for your business needs. Whether you're a small business or a large enterprise, we have tailored options for you.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Business Solutions</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Small Business:** Get expert advice and special pricing for your growing business.</li>
            <li>**Education:** Solutions for schools, colleges, and universities.</li>
            <li>**Enterprise:** Scalable solutions for large organizations.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Contact Our Business Team</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Our dedicated business team is ready to help you choose the right products and services. Contact us for a personalized consultation.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

