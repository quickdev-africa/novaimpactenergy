import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ShopForEducationPage() {
  return (
    <main>
      <Navbar />

      {/* Shop for Education section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Shop for Education</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Special pricing and resources for students, teachers, and educational institutions.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">For Students and Educators</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Student Discounts:** Save on Mac, iPad, and Apple accessories.</li>
            <li>**Teacher Resources:** Access professional development and curriculum materials.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">For Institutions</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Volume Pricing:** Special pricing for bulk purchases.</li>
            <li>**Deployment and Management:** Tools and support for deploying Apple devices in schools.</li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}

