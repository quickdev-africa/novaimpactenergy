import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Loading() {
  return (
    <main>
      <Navbar />
      
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center">
          <div className="relative w-16 h-16">
            <div className="absolute top-0 left-0 w-full h-full border-4 border-gray-200 rounded-full"></div>
            <div className="absolute top-0 left-0 w-full h-full border-4 border-t-[#0071e3] rounded-full animate-spin"></div>
          </div>
          <p className="mt-4 text-gray-500">Loading...</p>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
