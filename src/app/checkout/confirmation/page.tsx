"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CheckoutConfirmationPage() {
  const { clearCart, totalItems } = useCart();
  const router = useRouter();

  // If there are no items in the cart, redirect to home
  useEffect(() => {
    if (totalItems === 0) {
      router.push("/");
    } else {
      // Clear the cart after showing the confirmation
      clearCart();
    }
  }, [totalItems, router, clearCart]);

  // Generate a random order number
  const orderNumber = `APL${Math.floor(Math.random() * 1000000)
    .toString()
    .padStart(7, "0")}`;

  return (
    <main>
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="mb-8 flex justify-center">
          <CheckCircle className="w-16 h-16 text-green-500" />
        </div>

        <h1 className="text-3xl font-semibold text-[#1d1d1f] mb-4">Thank you for your order!</h1>
        <p className="text-xl text-[#1d1d1f] mb-8">
          Your order has been received and is being processed.
        </p>

        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <h2 className="text-lg font-medium mb-4">Order Details</h2>
          <div className="flex justify-between mb-2">
            <span className="text-gray-500">Order Number:</span>
            <span className="font-medium">{orderNumber}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-500">Date:</span>
            <span className="font-medium">{new Date().toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Payment Method:</span>
            <span className="font-medium">Credit Card</span>
          </div>
        </div>

        <p className="text-gray-500 mb-8">
          We'll send you a confirmation email with your order details and tracking information once your order ships.
        </p>

        <div className="space-y-4">
          <Link
            href="/"
            className="apple-button py-3 px-6 text-base inline-block"
          >
            Continue Shopping
          </Link>
          <p className="text-sm text-gray-500">
            Have questions about your order?{" "}
            <Link href="/support" className="text-[#0071e3] hover:underline">
              Contact Support
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
