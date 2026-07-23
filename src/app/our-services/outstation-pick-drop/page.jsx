import ServicesSection from "../components/ServicesSection";
import CarsGrid from "../components/CarsGrid";

export default function Page() {
  const cars = [
    { name: "Toyota Corolla Altis X", price: "8,000 Rs", img: "/images/toyota-corolla-altis-x.jpeg" },
    { name: "Honda Civic Latest", price: "13,000 Rs", img: "/images/latest-honda-civic.jpeg" },
    { name: "MG HS", price: "15,000 Rs", img: "/images/mg-hs.jpeg" },
    { name: "Toyota Fortuner", price: "18,000 Rs", img: "/images/toyota-fortuner.jpeg" },
  ];

  return (
    <div className="w-full min-h-screen bg-black text-white">
      <div
        className="w-full h-[60vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.70), rgba(0,0,0,0.70)), url('/images/toyota-fortuner.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl font-bold">Outstation Pick & Drop</h1>
      </div>

      <ServicesSection />
      <CarsGrid cars={cars} />
    </div>
  );
}
