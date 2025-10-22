import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Navbar />

      {/* Privacy Policy section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Privacy Policy</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Your privacy is important to Apple. So we’ve developed a Privacy Policy that covers how we collect, use, disclose, transfer, and store your information.</p>
          <p className="text-lg text-[#1d1d1f] mb-4">Please take a moment to familiarize yourself with our privacy practices and contact us if you have any questions.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Collection and Use of Non-Personal Information</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">We also collect data in a form that does not, on its own, permit direct association with any specific individual. We may collect, use, transfer, and disclose non-personal information for any purpose.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Cookies and Other Technologies</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple’s websites, online services, interactive applications, email messages, and advertisements may use “cookies” and other technologies such as pixel tags and web beacons. These technologies help us better understand user behavior, tell us which parts of our websites people have visited, and facilitate and measure the effectiveness of advertisements and web searches.</p>
          <p className="text-lg text-[#1d1d1f] mb-4">We treat information collected by cookies and other technologies as non-personal information. However, to the extent that Internet Protocol (IP) addresses or similar identifiers are considered personal information by local law, we also treat these identifiers as personal information. Similarly, to the extent that non-personal information is combined with personal information, we treat the combined information as personal information for the purposes of this Privacy Policy.</p>
          <Link href="/support" className="text-[#0071e3] text-lg font-medium hover:underline">
            Contact Apple Support &gt;
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

