import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function ShopWithSpecialistPage() {
  return (
    <main>
      <Navbar />

      {/* Shop with a Specialist section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Shop one-on-one with a Specialist in-store.</h1>
          <p className="text-xl text-[#1d1d1f] mb-8">Book a free appointment to get answers to your questions and personalised shopping help.</p>
          <Link href="https://www.apple.com/uk/retail/personal-session/" className="text-[#0071e3] text-lg font-medium hover:underline">
            Book a shopping session &gt;
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

