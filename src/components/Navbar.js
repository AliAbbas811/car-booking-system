"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="bg-black text-yellow-400 fixed top-0 left-0 w-full shadow-xl z-50 border-b border-yellow-600">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-10 py-3">

          {/* Logo */}
          <div className="text-2xl font-extrabold cursor-pointer">
            <Link href="/">CarRental</Link>
          </div>

          {/* MOBILE ICON */}
          <button
            className="md:hidden text-yellow-400"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center justify-between w-full gap-6 font-medium ml-8">
            <div className="flex items-center gap-6">
              <Link href="/" className="hover:text-white transition">Home</Link>

              <Link href="/cars-for-rent" className="hover:text-white transition">
                Cars For Rent in Lahore
              </Link>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setDesktopServicesOpen(true)}
                onMouseLeave={() => setDesktopServicesOpen(false)}
              >
                <div className="flex items-center gap-1 cursor-pointer hover:text-white">
                  Our Services <ChevronDown size={18} />
                </div>

                {desktopServicesOpen && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-black border border-yellow-600 rounded-lg shadow-lg z-50 flex flex-col py-2">
  <Link href="/our-services/cheapest-rent-a-car" className="px-4 py-2 text-white hover:bg-yellow-400 hover:text-black transition">
    Cheapest Rent a Car In Lahore
  </Link>

  <Link href="/our-services/luxury-cars" className="px-4 py-2 text-white hover:bg-yellow-400 hover:text-black transition">
    Luxury Car For Rent In Lahore
  </Link>

  <Link href="/our-services/rent-a-car-without-driver" className="px-4 py-2 text-white hover:bg-yellow-400 hover:text-black transition">
    Rent A Car Without Driver
  </Link>

  <Link href="/our-services/vans-coaster-services" className="px-4 py-2 text-white hover:bg-yellow-400 hover:text-black transition">
    Vans / Coaster Services
  </Link>

  <Link href="/our-services/outstation-pick-drop" className="px-4 py-2 text-white hover:bg-yellow-400 hover:text-black transition">
    Out Station Pick & Drop Service
  </Link>
</div>

                )}
              </div>

              <Link href="/tours" className="hover:text-white transition">Tours</Link>
              <Link href="/contact" className="hover:text-white transition">Contact Us</Link>
            </div>

            {/* PHONE BUTTON */}
            <a
              href="tel:+923008499507"
              className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-white transition"
            >
              📞 0328 4095811
            </a>
          </div>

        </div>

        {/* ---------------- MOBILE MENU ---------------- */}
        {mobileOpen && (
          <div className="md:hidden bg-black border-t border-yellow-600 px-6 py-4 flex flex-col gap-4 text-lg">

            <Link href="/" className="hover:text-white" onClick={() => setMobileOpen(false)}>Home</Link>

            <Link href="/cars-for-rent" className="hover:text-white" onClick={() => setMobileOpen(false)}>
              Cars For Rent in Lahore
            </Link>

            {/* Mobile Services */}
            <details className="text-yellow-400">
              <summary className="cursor-pointer py-2">Our Services</summary>
              <div className="flex flex-col gap-2 pl-4 mt-2">
                <Link href="/services/cheapest" onClick={() => setMobileOpen(false)}>Cheapest Rent a Car</Link>
                <Link href="/services/luxury" onClick={() => setMobileOpen(false)}>Luxury Cars</Link>
                <Link href="/services/without-driver" onClick={() => setMobileOpen(false)}>Without Driver</Link>
                <Link href="/services/vans-coaster" onClick={() => setMobileOpen(false)}>Vans / Coaster</Link>
                <Link href="/services/out-station" onClick={() => setMobileOpen(false)}>Out Station</Link>
              </div>
            </details>

            <Link href="/tours" className="hover:text-white" onClick={() => setMobileOpen(false)}>Tours</Link>

            <Link href="/contact" className="hover:text-white" onClick={() => setMobileOpen(false)}>Contact Us</Link>

            {/* Phone Button Mobile */}
            <a
              href="tel:+923284095811"
              className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold text-center mt-2"
            >
              📞 Call Now
            </a>

          </div>
        )}
      </nav>
    </>
  );
}
