"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CarsForRent() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/cars")
      .then((res) => res.json())
      .then((data) => {
        setCars(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching cars:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="w-full min-h-screen bg-black text-white">
      {/* 🔥 TOP BANNER IMAGE */}
      <div
        className="w-full h-[60vh] flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.70), rgba(0,0,0,0.70)), url('/images/civic.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl font-bold drop-shadow-lg">Cars For Rent</h1>
      </div>

      {/* 🔥 SUB HEADING UNDER BANNER */}
      <div className="text-center mt-10">
        <h2 className="text-3xl font-bold text-yellow-400">
          Cars For Rent in Lahore
        </h2>
        <p className="text-gray-300 mt-2">
          Best cars available on daily rental basis at affordable prices
        </p>
      </div>

      {/* 🔥 CARS GRID */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {loading && <p className="text-white col-span-full text-center">Loading cars...</p>}

        {!loading &&
          cars.map((car) => (
            <div
              key={car.id}
              className="bg-gray-900 rounded-xl shadow-lg border border-gray-700 p-4 flex flex-col"
            >
              <div className="w-full h-48 relative">
                <Image
                  src={car.img}
                  alt={car.name}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>

              <h2 className="text-xl font-bold mt-4">{car.name}</h2>
              <p className="text-yellow-400 font-semibold">{car.price}</p>

              {/* 🔥 BOOK NOW BUTTON → CONTACT PAGE */}
              <Link href="/contact">
                <button className="mt-4 bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-8 rounded-lg transition w-full">
                  Book Now
                </button>
              </Link>
            </div>
          ))}

        {!loading && cars.length === 0 && (
          <p className="text-white col-span-full text-center">No cars available right now.</p>
        )}
      </div>
    </div>
  );
}
