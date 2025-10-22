import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function SalesPolicyPage() {
  return (
    <main>
      <Navbar />

      {/* Sales Policy section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Sales Policy</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">This Sales Policy applies to all purchases made through the Apple website. By placing an order, you agree to be bound by this policy.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Pricing and Availability</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">All prices are subject to change without notice. Apple reserves the right to modify or discontinue products at any time without prior notice. We do not guarantee the availability of any product listed on our website.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Order Acceptance</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Your receipt of an electronic or other form of order confirmation does not signify our acceptance of your order, nor does it constitute confirmation of our offer to sell. Apple reserves the right at any time after receipt of your order to accept or decline your order for any reason.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Shipping and Delivery</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Shipping and delivery dates are estimates only and cannot be guaranteed. Apple is not liable for any delays in shipments.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Returns and Refunds</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Please refer to our separate Returns and Refunds Policy for detailed information on product returns and refunds.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

