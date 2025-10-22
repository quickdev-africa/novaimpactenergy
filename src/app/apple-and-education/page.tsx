import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AppleAndEducationPage() {
  return (
    <main>
      <Navbar />

      {/* Apple and Education section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple and Education</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple products empower educators and inspire students. Discover how Apple technology can transform learning and teaching.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Solutions for Learning</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**iPad:** A versatile tool for interactive learning and creativity.</li>
            <li>**Mac:** Powerful performance for research, design, and coding.</li>
            <li>**Apple School Manager:** Streamline deployment and management of Apple devices.</li>
            <li>**Classroom App:** Empower teachers to guide learning and manage student devices.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Professional Development</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple offers resources and programs to help educators integrate technology effectively into their curriculum.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

