import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AppleCampPage() {
  return (
    <main>
      <Navbar />

      {/* Apple Camp section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple Camp</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Apple Camp is a free program for kids aged 8-12 and their parents. Campers choose one of three tracks and spend 90 minutes a day for three days at the Apple Store learning how to create their own projects.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">What You'll Learn</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>Coding with Swift Playgrounds</li>
            <li>Creating movies with iMovie</li>
            <li>Designing interactive books with GarageBand</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">How to Participate</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Registration for Apple Camp opens in summer. Check back for updates on dates and locations.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

