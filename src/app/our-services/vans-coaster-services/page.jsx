import ServicesSection from "../components/ServicesSection";
import CarsGrid from "../components/CarsGrid";

export default function Page() {
  const cars = [
    { name: "Toyota Hiace", price: "12,000 Rs", img: "/images/toyota-hiace.jpeg" },
    { name: "Saloon Coaster", price: "20,000 Rs", img: "/images/saloon-coaster.jpeg" },
    { name: "Toyota Revo", price: "16,000 Rs", img: "/images/toyota-revo.jpeg" },
    { name: "KIA Sportage", price: "15,000 Rs", img: "/images/kia-sportage.jpeg" },
  ];

  return (
    <div className="w-full min-h-screen bg-black text-white">
      <div
        className="w-full h-[60vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.70), rgba(0,0,0,0.70)), url('/images/toyota-hiace.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl font-bold">Vans & Coaster Services</h1>
      </div>

      <ServicesSection />
      <CarsGrid cars={cars} />
    </div>
  );
}
