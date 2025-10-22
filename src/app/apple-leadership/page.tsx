import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AppleLeadershipPage() {
  return (
    <main>
      <Navbar />

      {/* Apple Leadership section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple Leadership</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Meet the executive team and Board of Directors who lead Apple.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Executive Team</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Tim Cook:** Chief Executive Officer</li>
            <li>**Jeff Williams:** Chief Operating Officer</li>
            <li>**Luca Maestri:** Chief Financial Officer</li>
            <li>**Deirdre O’Brien:** Senior Vice President, Retail + People</li>
            <li>**Craig Federighi:** Senior Vice President, Software Engineering</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Board of Directors</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Learn about the members of Apple's Board of Directors.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

