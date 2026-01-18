"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-green-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-lime-200">
          🌿 Green Nursery
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <Link href="/" className="hover:text-lime-200 transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-lime-200 transition">
            About
          </Link>
          <Link href="/all-plants" className="hover:text-lime-200 transition">
            All Plants
          </Link>
          <Link href="/contact" className="hover:text-lime-200 transition">
            Contact
          </Link>
          <Link
            href="/#"
            className="bg-lime-200 text-green-700 px-4 py-2 rounded-lg hover:bg-lime-300 transition"
          >
            Login
          </Link>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-green-600 px-6 pb-4 space-y-3">
          <Link href="/" className="block hover:text-lime-200 transition">
            Home
          </Link>
          <Link href="/about" className="block hover:text-lime-200 transition">
            About
          </Link>
          <Link
            href="/all-plants"
            className="block hover:text-lime-200 transition"
          >
            All Plants
          </Link>
          <Link
            href="/contact"
            className="block hover:text-lime-200 transition"
          >
            Contact
          </Link>
          <Link
            href="/#"
            className="block bg-lime-200 text-green-700 px-4 py-2 rounded-lg hover:bg-lime-300 transition"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
