import ServicesSection from "../components/ServicesSection";
import CarsGrid from "../components/CarsGrid";

export default function Page() {
  const cars = [
    { name: "Toyota Corolla Gli", price: "6,000 Rs", img: "/images/toyota-corolla-gli.jpeg" },
    { name: "Toyota Yaris Ative X", price: "6,000 Rs", img: "/images/toyota-yaris-ative-x.jpeg" },
    { name: "Honda BRV", price: "8,000 Rs", img: "/images/honda-brv.jpeg" },
    { name: "Toyota Corolla Altis X", price: "8,000 Rs", img: "/images/toyota-corolla-altis-x.jpeg" },
  ];

  return (
    <div className="w-full min-h-screen bg-black text-white">

      {/* Banner */}
      <div
        className="w-full h-[60vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.70), rgba(0,0,0,0.70)), url('/images/civic.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl font-bold">Cheapest Rent a Car</h1>
      </div>

      <ServicesSection />
      <CarsGrid cars={cars} />
    </div>
  );
}
