"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12 mt-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-300">

        {/* COLUMN 1 - Contact Info */}
        <div>
          <h3 className="text-xl font-bold text-white mb-3">Contact Us</h3>
          <p>
            <a href="https://goo.gl/maps/your-address" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
               Address: 295-Q, Phase 2, DHA Lahore, 54000
            </a>
          </p>
          <p>
            <a href="tel:+923008499507" className="hover:text-yellow-400"> Call Us: +92 300 8499507</a>
          </p>
          <p>
            <a href="tel:+923218499507" className="hover:text-yellow-400"> Call Us: +92 321 8499507</a>
          </p>
          <p>
            <a href="mailto:info@rentacarlahore.net" className="hover:text-yellow-400"> Email: info@rentacarlahore.net</a>
          </p>
          <p> Working Hours: 24/7</p>
        </div>

        {/* COLUMN 2 - Quick Links */}
        <div>
          <h3 className="text-xl font-bold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 list-disc list-inside">
            <li><Link href="/" className="hover:text-yellow-400">Home</Link></li>
            <li><Link href="/about" className="hover:text-yellow-400">About Us</Link></li>
            <li><Link href="/cars" className="hover:text-yellow-400">Cars</Link></li>
            <li><Link href="/services" className="hover:text-yellow-400">Our Services</Link></li>
            <li><Link href="/tours" className="hover:text-yellow-400">Tours</Link></li>
            <li><Link href="/contact" className="hover:text-yellow-400">Contact Us</Link></li>
          </ul>
        </div>

        {/* COLUMN 3 - Services */}
        <div>
          <h3 className="text-xl font-bold text-white mb-3">Our Services</h3>
          <ul className="space-y-2 list-disc list-inside">
            <li><Link href="/services/cheapest" className="hover:text-yellow-400">Cheapest Rent a Car In Lahore</Link></li>
            <li><Link href="/services/luxury" className="hover:text-yellow-400">Luxury Car For Rent In Lahore</Link></li>
            <li><Link href="/services/without-driver" className="hover:text-yellow-400">Rent A Car Without Driver</Link></li>
            <li><Link href="/services/vans-coaster" className="hover:text-yellow-400">Vans / Coaster Services</Link></li>
            <li><Link href="/services/out-station" className="hover:text-yellow-400">Out Station Pick & Drop Service</Link></li>
          </ul>
        </div>
      </div>

      <p className="text-center text-gray-500 mt-10">
        Copyright © 2025 Fast Track Tours & Rentals | Lahore Branch | All Rights Reserved
      </p>
    </footer>
  );
}
