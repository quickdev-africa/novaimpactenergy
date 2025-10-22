import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function IcloudPage() {
  return (
    <main>
      <Navbar />

      {/* iCloud section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">iCloud</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">iCloud keeps your photos, files, notes, and more safe and available wherever you are. It automatically backs up your iPhone, iPad, and iPod touch. And it makes sharing photos, calendars, and locations with friends and family easy.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">iCloud+</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Upgrade to iCloud+ for more storage and features like Private Relay, Hide My Email, and HomeKit Secure Video support.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Pricing</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">5GB: Free</p>
          <p className="text-lg text-[#1d1d1f] mb-4">50GB: £0.99/month</p>
          <p className="text-lg text-[#1d1d1f] mb-4">200GB: £2.99/month</p>
          <p className="text-lg text-[#1d1d1f] mb-4">2TB: £8.99/month</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

