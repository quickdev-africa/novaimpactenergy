import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "Nova Impact Energy - Solar Inverters, PV Modules & Battery Solutions",
  description: "Shop premium solar inverters, PV modules, batteries and accessories from leading brands like Itel. Professional solar solutions with expert support and competitive pricing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ClientBody>
        <CartProvider>
          {children}
        </CartProvider>
      </ClientBody>
    </html>
  );
}
