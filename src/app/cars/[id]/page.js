"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

export default function CarDetailsPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/cars/${id}`)
      .then((res) => res.json())
      .then((data) => setCar(data))
      .catch((err) => console.error("Error fetching car:", err));
  }, [id]);

  const toggle = (val) => setOpen(open === val ? null : val);

  if (!car) {
    return (
      <div className="text-center text-white py-20">
        <h1 className="text-3xl">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pt-24 pb-20">

      <div className="w-full bg-black text-yellow-400 py-10 text-center text-4xl font-bold tracking-wide">
        {car.name.toUpperCase()}
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 mt-14 px-5">

        <div className="w-full max-w-4xl mx-auto rounded-xl overflow-hidden shadow-xl mb-10">
          <Image
            src={car.img}
            alt={car.name}
            width={1200}
            height={700}
            className="w-full h-auto object-cover"
          />
        </div>

        <div>
          <h1 className="text-4xl font-bold text-yellow-400 mb-6">
            {car.name} For Rent In Lahore.
          </h1>

          <div className="mb-6 space-y-3 text-left">
            <div>
              <h3 className="text-lg text-gray-300">Engine</h3>
              <p className="text-xl font-semibold text-white">{car.engine}</p>
            </div>

            <div>
              <h3 className="text-lg text-gray-300">Seating Capacity</h3>
              <p className="text-xl font-semibold text-white">
                {car.seats} Persons
              </p>
            </div>
          </div>

          <div className="space-y-4">

            <div
              className="border border-gray-300 py-4 px-6 rounded-lg cursor-pointer flex justify-between items-center"
              onClick={() => toggle(1)}
            >
              <span className="text-xl font-semibold">Per Day Rent</span>
              <Plus />
            </div>
            {open === 1 && (
              <div className="bg-gray-100 p-4 rounded-lg text-black text-lg">
                <p><b>{car.price}</b> per day</p>
              </div>
            )}

            <div
              className="border border-gray-300 py-4 px-6 rounded-lg cursor-pointer flex justify-between items-center"
              onClick={() => toggle(2)}
            >
              <span className="text-xl font-semibold">Per Week Rent</span>
              <Plus />
            </div>
            {open === 2 && (
              <div className="bg-gray-100 p-4 rounded-lg text-black text-lg">
                <p>Weekly package available on request.</p>
              </div>
            )}

            <div
              className="border border-gray-300 py-4 px-6 rounded-lg cursor-pointer flex justify-between items-center"
              onClick={() => toggle(3)}
            >
              <span className="text-xl font-semibold">Per Month Rent</span>
              <Plus />
            </div>
            {open === 3 && (
              <div className="bg-gray-100 p-4 rounded-lg text-black text-lg">
                <p>Monthly package available on request.</p>
              </div>
            )}
          </div>

          <div className="text-center mt-8">
            <a
              href="/contact"
              target="_blank"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-10 rounded-lg transition text-xl"
            >
              BOOK NOW
            </a>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="max-w-4xl mx-auto mt-14 bg-gray-900 p-6 rounded-xl border border-gray-700">
        <h2 className="text-2xl font-bold text-yellow-400 mb-4">Car Features</h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-300">
          {car.features?.map((f, idx) => (
            <li key={idx}>✔ {f}</li>
          ))}
        </ul>
      </div>

      {/* DESCRIPTION */}
      <div className="max-w-4xl mx-auto mt-10 bg-gray-900 p-6 rounded-xl border border-gray-700">
        <h2 className="text-2xl font-bold text-yellow-400 mb-3">Description</h2>
        <p className="text-gray-300 leading-relaxed">
          Rent the {car.name} in Lahore for the best and most comfortable travel experience.
        </p>
      </div>

    </div>
  );
}
