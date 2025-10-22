import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <main>
      <Navbar />

      {/* Privacy section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple Privacy Policy</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Your privacy is a fundamental human right. At Apple, we design our products and services to protect it.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Our Commitment to Your Privacy</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Data Minimization:** We strive to collect only the data necessary to provide our services.</li>
            <li>**On-Device Processing:** Where possible, we process data on your device, not on our servers.</li>
            <li>**Transparency and Control:** We provide clear information about what data we collect and give you control over it.</li>
            <li>**Security:** We use strong encryption and security measures to protect your data.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Privacy Resources</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Learn more about our privacy policy, privacy controls, and how to manage your data.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

