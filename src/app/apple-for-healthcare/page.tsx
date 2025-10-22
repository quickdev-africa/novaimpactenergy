import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AppleForHealthcarePage() {
  return (
    <main>
      <Navbar />

      {/* Apple for Healthcare section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple for Healthcare</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple products and platforms are transforming healthcare, empowering patients, and enabling medical professionals to deliver better care.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Solutions for Patients</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Health App:** Track health data, manage medications, and share information with caregivers.</li>
            <li>**Apple Watch:** Monitor heart rate, detect falls, and track activity for a healthier lifestyle.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Solutions for Professionals</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Electronic Health Records (EHR):** Access and manage patient data securely on iPad and iPhone.</li>
            <li>**Telehealth:** Conduct virtual consultations with patients using FaceTime and other communication tools.</li>
            <li>**Medical Research:** Collect and analyze health data for clinical trials and research studies.</li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}

