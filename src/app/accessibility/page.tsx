import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AccessibilityPage() {
  return (
    <main>
      <Navbar />

      {/* Accessibility section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Accessibility at Apple</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple believes that technology is most powerful when it empowers everyone. That’s why our products and services are designed with accessibility in mind, from the ground up.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Features for Everyone</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Vision:** VoiceOver, Zoom, Display Accommodations, Magnifier, and more.</li>
            <li>**Hearing:** Live Listen, Sound Recognition, Made for iPhone hearing aids, and more.</li>
            <li>**Mobility:** AssistiveTouch, Switch Control, Voice Control, and more.</li>
            <li>**Cognition:** Guided Access, Siri, Dictation, and more.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Accessibility Support</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Our teams are dedicated to helping you get the most out of your Apple products. Visit an Apple Store or contact Apple Support for personalized assistance.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

