"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from 'next/link';

export default function NovaNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Store", href: "/store" },
    { label: "Itel", href: "/itel" },
    { label: "Batteries", href: "/batteries" },
    { label: "PV Modules", href: "/pv-modules" },
    { label: "Mounting System", href: "/mounting-system" },
    { label: "Accessories", href: "/accessories" },
    { label: "Support", href: "/support" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-50">
        <nav className="flex items-center justify-between h-11 px-6 max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-sm font-normal text-gray-900">Nova</span>
          </div>

          {/* Desktop Menu - Hidden on mobile */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center space-x-12">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-normal text-gray-900 hover:text-gray-600 transition-colors whitespace-nowrap"
                  style={{ textDecoration: 'none', color: '#1D1D1F' }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Icons - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-lg text-gray-900 hover:text-gray-600 transition-colors" type="button">🔍</button>
            <button className="text-lg text-gray-900 hover:text-gray-600 transition-colors" type="button">🛒</button>
          </div>

          {/* Mobile Menu Button - Only visible on mobile */}
          <button
            className="md:hidden text-gray-900 p-2"
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Dropdown Menu - Only visible on mobile */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="px-6 py-4 space-y-4">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-base font-normal text-gray-900 hover:text-gray-600 transition-colors py-2"
                  style={{ textDecoration: 'none', color: '#1D1D1F' }}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex justify-center space-x-6 pt-4 border-t border-gray-200">
                <button className="text-xl hover:opacity-70 transition" type="button">🔍</button>
                <button className="text-xl hover:opacity-70 transition" type="button">🛒</button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Spacer for fixed navigation */}
      <div className="h-16" />
    </>
  );
}