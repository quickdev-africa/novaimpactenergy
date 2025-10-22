import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ShoppingHelpPage() {
  return (
    <main>
      <Navbar />

      {/* Shopping Help section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Shopping Help</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Need help with your purchase? Find answers to common questions about shopping at Apple.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Ordering and Payment</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>How to place an order</li>
            <li>Accepted payment methods</li>
            <li>Order status and tracking</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Shipping and Delivery</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>Shipping options and costs</li>
            <li>Delivery times</li>
            <li>International shipping</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Returns and Refunds</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>Return policy</li>
            <li>How to return an item</li>
            <li>Refund process</li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}

