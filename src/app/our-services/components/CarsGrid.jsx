import Image from "next/image";
import Link from "next/link";

export default function CarsGrid({ cars }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
      {cars.map((car, i) => (
        <div key={i} className="bg-gray-900 p-4 rounded-xl border border-gray-700">
          <div className="relative h-48 w-full">
            <Image src={car.img} alt={car.name} fill className="object-cover rounded-lg" />
          </div>

          <h2 className="text-xl font-bold mt-3">{car.name}</h2>
          <p className="text-yellow-400">{car.price}</p>

          <Link href="/contact">
            <button className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-lg">
              Book Now
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
}
