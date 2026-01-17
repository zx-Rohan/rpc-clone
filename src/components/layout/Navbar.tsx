// components/layout/Navbar.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Home, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white border-b">
      <div className="mx-auto max-w-7xl px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Home size={30} color="red"/>
          <div>
            <p className="font-bold text-lg text-red-700">RPC</p>
            <p className="text-xs text-gray-500">Rudra Portable Cabins</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium">
          <Link className="text-black" href="/">Home</Link>
          <Link className="text-black" href="null">About Us</Link>
          <Link className="text-black" href="/products">Products</Link>
             <Link
          href="/contact"
          className="hidden md:inline-block rounded-md bg-[#9b1c1f] px-6 py-2 text-white text-sm font-semibold"
        >
          Contact Us
        </Link>
        </nav>

        {/* CTA */}
     

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="flex flex-col gap-4 px-4 py-4 text-sm">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/about" onClick={() => setOpen(false)}>About Us</Link>
            <Link href="/products" onClick={() => setOpen(false)}>Products</Link>
            <Link
              href="/contact"
              className="rounded-md bg-[#9b1c1f] px-4 py-2 text-white text-center"
              onClick={() => setOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
