import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function SupplierResponsibilityPage() {
  return (
    <main>
      <Navbar />

      {/* Supplier Responsibility section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Supplier Responsibility</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple is committed to ensuring safe and ethical working conditions throughout our supply chain. We believe that every worker deserves to be treated with dignity and respect.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Our Standards</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Labor and Human Rights:** Protecting workers' rights, ensuring fair wages, and prohibiting forced labor.</li>
            <li>**Health and Safety:** Providing a safe and healthy work environment.</li>
            <li>**Environment:** Minimizing environmental impact and promoting sustainable practices.</li>
            <li>**Ethics:** Upholding the highest standards of business ethics and integrity.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Transparency and Accountability</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">We regularly audit our suppliers and publish annual progress reports to ensure accountability and continuous improvement.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

