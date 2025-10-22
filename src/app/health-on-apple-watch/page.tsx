import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function HealthOnAppleWatchPage() {
  return (
    <main>
      <Navbar />

      {/* Health on Apple Watch section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Health on Apple Watch</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple Watch is a powerful health companion, offering advanced features to help you stay active, healthy, and connected.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Key Health Features</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**ECG App:** Take an electrocardiogram from your wrist.</li>
            <li>**Blood Oxygen App:** Measure your blood oxygen levels.</li>
            <li>**Heart Rate Notifications:** Get alerts for high or low heart rates, and irregular heart rhythm.</li>
            <li>**Fall Detection:** Automatically calls emergency services if you take a hard fall.</li>
            <li>**Cycle Tracking:** Log your menstrual cycle and receive predictions.</li>
            <li>**Mindfulness App:** Practice mindfulness with guided meditations and reflections.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Fitness Tracking</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Track your daily activity, workouts, and progress with comprehensive fitness metrics.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

