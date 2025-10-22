"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-semibold text-[#1d1d1f] mb-4">404</h1>
        <h2 className="text-3xl font-medium text-[#1d1d1f] mb-6">Page Not Found</h2>
        <p className="text-lg text-gray-500 mb-8 max-w-md mx-auto">
          お探しのページは見つかりませんでした。移動されたか、削除された可能性があります。
        </p>
        
        <div className="space-y-4">
          <Link href="/" className="apple-button py-3 px-6 text-base inline-block">
            ホームに戻る
          </Link>
          <p className="text-md text-gray-600">または、以下のページをお試しください:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/mac" className="text-[#0071e3] hover:underline">Mac</Link>
            <Link href="/iphone" className="text-[#0071e3] hover:underline">iPhone</Link>
            <Link href="/ipad" className="text-[#0071e3] hover:underline">iPad</Link>
            <Link href="/watch" className="text-[#0071e3] hover:underline">Apple Watch</Link>
            <Link href="/airpods" className="text-[#0071e3] hover:underline">AirPods</Link>
            <Link href="/support" className="text-[#0071e3] hover:underline">サポート</Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}


