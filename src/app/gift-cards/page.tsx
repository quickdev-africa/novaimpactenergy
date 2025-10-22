import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function GiftCardsPage() {
  return (
    <main>
      <Navbar />

      {/* Gift Cards section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Apple Gift Cards</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Give the gift of Apple. Apple Gift Cards are perfect for any occasion. Use them to buy products, accessories, apps, games, music, movies, TV shows, and more.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Where to use your Apple Gift Card</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">You can use an Apple Gift Card to buy products and accessories at any Apple Store or on apple.com. Or use it for apps, games, music, movies, TV shows, iCloud, and more.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">How to redeem</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">To redeem, simply scratch off the label on the back of the card to reveal the 16-digit code. Then enter the code in the App Store, iTunes Store, or Apple Books.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

