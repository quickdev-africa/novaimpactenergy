import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function SetupDevicePage() {
  return (
    <main>
      <Navbar />

      {/* Setup Device section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Set up your new device from a Specialist.</h1>
          <p className="text-xl text-[#1d1d1f] mb-8">Book a free online session to learn the basics and get set up.</p>
          <Link href="https://support.apple.com/personal-session/" className="text-[#0071e3] text-lg font-medium hover:underline">
            Book a session &gt;
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

