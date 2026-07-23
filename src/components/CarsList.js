"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function CarsList() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/cars")
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((err) => console.error("Error fetching cars:", err));
  }, []);

  return (
    <div className="bg-black py-10 px-4 md:px-20 text-white">
      <h2 className="text-3xl font-bold text-center mb-10 text-yellow-400">
        Rent a Car Lahore
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {cars.map((car) => (
          <Link key={car.id} href={`/cars/${car.id}`}>
            <div className="bg-gray-900 rounded-xl shadow-xl p-5 text-center cursor-pointer hover:scale-105 transition duration-300 border border-gray-700 hover:border-yellow-500">
              <div className="w-full h-52 relative mb-3">
                <Image
                  src={car.img}
                  alt={car.name}
                  fill
                  className="rounded-lg object-cover border border-gray-600"
                />
              </div>

              <h3 className="text-xl font-semibold">{car.name}</h3>
              <p className="text-yellow-400 font-bold mt-1">{car.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
