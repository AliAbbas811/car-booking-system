import ServicesSection from "../components/ServicesSection";
import CarsGrid from "../components/CarsGrid";

export default function Page() {
  const cars = [
    { name: "Mercedes C200", price: "60,000 Rs", img: "/images/mercedes-c200.jpeg" },
    { name: "Audi A6", price: "45,000 Rs", img: "/images/audi-a6.jpeg" },
    { name: "Land Cruiser Prado", price: "22,000 Rs", img: "/images/land-cruiser-prado.jpeg" },
    { name: "Land Cruiser V8", price: "35,000 Rs", img: "/images/land-cruiser-v8.jpeg" },
  ];

  return (
    <div className="w-full min-h-screen bg-black text-white">
      <div
        className="w-full h-[60vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.70), rgba(0,0,0,0.70)), url('/images/audi-a6.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl font-bold">Luxury Cars For Rent</h1>
      </div>

      <ServicesSection />
      <CarsGrid cars={cars} />
    </div>
  );
}
