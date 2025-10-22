"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Link from "next/link";

interface HamburgerMenuProps {
  links: { name: string; href: string }[];
}

export function HamburgerMenu({ links }: HamburgerMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild className="md:hidden">
        <button className="apple-nav-item relative w-6 h-6" aria-label="Menu">
          <div
            className={`absolute top-1/2 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
              isOpen ? "rotate-45 translate-y-0" : "-translate-y-1"
            }`}
          />
          <div
            className={`absolute top-1/2 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <div
            className={`absolute top-1/2 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
              isOpen ? "-rotate-45 translate-y-0" : "translate-y-1"
            }`}
          />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[280px] sm:w-[350px] pt-12">
        <div className="flex flex-col space-y-4 pt-4">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium py-2 hover:text-[#0071e3] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
