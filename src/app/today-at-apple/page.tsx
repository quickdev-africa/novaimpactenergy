import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function TodayAtApplePage() {
  return (
    <main>
      <Navbar />

      {/* Today at Apple section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Join free sessions at your Apple Store.</h1>
          <p className="text-xl text-[#1d1d1f] mb-8">Learn about your device and get help from Apple Creatives at Today at Apple.</p>
          <Link href="https://www.apple.com/uk/today/" className="text-[#0071e3] text-lg font-medium hover:underline">
            Find sessions near you &gt;
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

