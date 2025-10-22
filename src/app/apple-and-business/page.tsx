import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AppleAndBusinessPage() {
  return (
    <main>
      <Navbar />

      {/* Apple and Business section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple and Business</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple products are designed to help your business thrive. From powerful devices to intuitive software, Apple provides the tools you need to succeed.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Why Apple for Business?</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Security:** Advanced security features protect your business data.</li>
            <li>**Productivity:** Powerful apps and intuitive interfaces boost employee productivity.</li>
            <li>**Integration:** Seamless integration with existing business systems.</li>
            <li>**Support:** Dedicated business support and services.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Solutions for Every Business</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Whether you're a small startup or a large enterprise, Apple has solutions to meet your business needs. Explore our range of products and services tailored for business.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

