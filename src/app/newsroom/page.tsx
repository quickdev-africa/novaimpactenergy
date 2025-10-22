import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NewsroomPage() {
  return (
    <main>
      <Navbar />

      {/* Newsroom section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple Newsroom</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">The latest news and updates from Apple, including press releases, media alerts, and executive bios.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Latest News</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Press Releases:** Official announcements about new products, services, and company initiatives.</li>
            <li>**Features:** In-depth stories about Apple's impact on technology, creativity, and society.</li>
            <li>**Photos:** High-resolution images for media use.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Media Resources</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Access media kits, press contacts, and guidelines for using Apple's brand assets.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

