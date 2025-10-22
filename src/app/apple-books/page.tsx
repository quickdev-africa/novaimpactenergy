import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AppleBooksPage() {
  return (
    <main>
      <Navbar />

      {/* Apple Books section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple Books</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Discover millions of books and audiobooks. All in one place.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Read and Listen</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Explore bestsellers, discover new authors, and dive into captivating stories. With Apple Books, you can read on your iPhone, iPad, Mac, or Apple Watch.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Audiobooks</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Listen to your favorite books on the go. Apple Books offers a wide selection of audiobooks, perfect for your commute or workout.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

