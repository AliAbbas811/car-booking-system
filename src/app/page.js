"use client";

import { useRouter } from "next/navigation";
import CarsList from "@/components/CarsList";

export default function HomePage() {
  const router = useRouter();

  const handleBookNow = () => {
    router.push("/contact");
  };

  return (
    <>
      <section
        className="relative w-full h-screen flex items-center pl-8 md:pl-20 text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.50), rgba(0,0,0,0.50)), url('/images/city.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 max-w-xl">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 text-yellow-400 drop-shadow-lg">
            Hire Rent a Car in Lahore
          </h1>

          <button
            onClick={handleBookNow}
            className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-yellow-500 transition shadow-lg"
          >
            Book Now
          </button>
        </div>
      </section>

      <div className="p-10">
        <CarsList />
      </div>
    </>
  );
}
