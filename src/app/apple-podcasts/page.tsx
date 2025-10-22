import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ApplePodcastsPage() {
  return (
    <main>
      <Navbar />

      {/* Apple Podcasts section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple Podcasts</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Discover millions of podcasts. All in one place.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Listen and Subscribe</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Explore popular shows, discover new voices, and subscribe to your favorites. With Apple Podcasts, you can listen on your iPhone, iPad, Mac, Apple Watch, or HomePod.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">For Creators</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Learn how to create, distribute, and monetize your podcast with Apple Podcasts Connect.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

