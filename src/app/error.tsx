"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <main>
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold text-[#1d1d1f] mb-4">Something went wrong</h1>
        <p className="text-lg text-gray-500 mb-8 max-w-md mx-auto">
          We're sorry, but something went wrong. Please try again later.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={reset}
            className="apple-button py-3 px-6 text-base"
          >
            Try again
          </button>
          
          <Link href="/" className="apple-button-secondary py-3 px-6 text-base">
            Return to Home
          </Link>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
