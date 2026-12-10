import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#002B5B] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Filters column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Filters</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-blue-100">
              <li>
                <Link href="/" className="hover:text-white transition">
                  All
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=electronics"
                  className="hover:text-white transition"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=clothing"
                  className="hover:text-white transition"
                >
                  Clothing
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=home"
                  className="hover:text-white transition"
                >
                  Home
                </Link>
              </li>
            </ul>
            <p className="mt-7 text-xs text-blue-200/90">
              &copy; 2026 WhatBytes. All rights reserved.
            </p>
          </div>

          {/* About Us column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About Us</h3>
            <ul className="space-y-2.5 text-sm text-blue-100">
              <li>
                <Link href="/#top" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@whatbytes-store.example"
                  className="hover:text-white transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#1565C0] hover:bg-[#1E88E5] flex items-center justify-center text-white transition"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-[#1565C0] hover:bg-[#1E88E5] flex items-center justify-center text-white transition"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#1565C0] hover:bg-[#1E88E5] flex items-center justify-center text-white transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
