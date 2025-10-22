import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function EventsPage() {
  return (
    <main>
      <Navbar />

      {/* Events section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple Events</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Stay up-to-date with the latest Apple events, keynotes, and product announcements.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Upcoming Events</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>Check back soon for information on our next event.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Past Events</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**WWDC:** Worldwide Developers Conference, showcasing the latest software and technologies.</li>
            <li>**Apple Keynotes:** Major product launch events for iPhone, Mac, iPad, and more.</li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}

