"use client";

import { useEffect } from "react";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  // Remove any extension-added classes during hydration
  useEffect(() => {
    // This runs only on the client after hydration
    document.body.className = `${inter.variable} font-sans antialiased`;
  }, []);

  return (
    <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
      {children}
    </body>
  );
}
