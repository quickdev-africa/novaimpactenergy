import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function OrderStatusPage() {
  return (
    <main>
      <Navbar />

      {/* Order Status section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Order Status</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Check the status of your recent Apple Store order.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Track Your Order</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Enter your order number and email address to view your order details, track your shipment, and manage your delivery.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Order History</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Sign in with your Apple ID to view your complete order history, including past purchases and digital content.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

