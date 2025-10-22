"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart } from "@/components/ShoppingCart";
import { SearchBar } from "@/components/SearchBar";
import { HamburgerMenu } from "@/components/HamburgerMenu";

const navLinks = [
  { name: "Store", href: "/store" },
  { name: "Inverters", href: "/inverters" },
  { name: "PV Modules", href: "/pv-modules" },
  { name: "Batteries", href: "/batteries" },
  { name: "Mounting", href: "/mounting-system" },
  { name: "Itel", href: "/itel" },
  { name: "Accessories", href: "/accessories" },
  { name: "Solutions", href: "/solutions" },
  { name: "Support", href: "/support" },
];

export function Navbar() {

  return (
    <nav className="apple-nav">
      <div className="container mx-auto px-4 h-12 flex items-center justify-between">
        {/* Nova Impact Energy Logo */}
        <Link href="/" className="apple-nav-item z-10 font-semibold text-lg">
          <span className="text-[#1d1d1f]">Nova</span>
          <span className="text-blue-600 ml-1">Impact</span>
          <span className="text-green-600 ml-1">Energy</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="apple-nav-item">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button (visible on small screens) */}
        <HamburgerMenu links={navLinks} />

        {/* Right Icons */}
        <div className="flex items-center space-x-5">
          <SearchBar />
          <ShoppingCart />
        </div>
      </div>
    </nav>
  );
}
