"use client";
import Link from "next/link";

import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-green-700 text-white py-12 mt-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-lime-200 my-4">
            🌿 Green Nursery
          </h2>
          <p className="text-gray-200">
            Bringing greenery to your home with healthy plants, expert guidance,
            and eco-friendly solutions.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-lime-200 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-lime-200 transition">
                About
              </Link>
            </li>
            <li>
              <Link
                href="/all-plants"
                className="hover:text-lime-200 transition"
              >
                All Plants
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-lime-200 transition">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-lime-200 transition">
                Admin Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p>Email: info@greennursery.com</p>
          <p>Phone: +880 1234 567890</p>
          <p>Address: 123 Green St, Dhaka, Bangladesh</p>

          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-lime-200">
              <FaFacebook />
            </a>
            <a href="#" className="hover:text-lime-200">
              <FaXTwitter />
            </a>

            <a href="#" className="hover:text-lime-200">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-gray-300">
        &copy; {new Date().getFullYear()} Green Nursery. All rights reserved.
      </div>
    </footer>
  );
}
