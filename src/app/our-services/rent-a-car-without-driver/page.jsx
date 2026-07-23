import ServicesSection from "../components/ServicesSection";
import CarsGrid from "../components/CarsGrid";

export default function Page() {
  const cars = [
    { name: "Toyota Yaris", price: "6,000 Rs", img: "/images/toyota-yaris-ative-x.jpeg" },
    { name: "Toyota Corolla Gli", price: "6,000 Rs", img: "/images/toyota-corolla-gli.jpeg" },
    { name: "Honda Civic", price: "10,000 Rs", img: "/images/honda-civic.jpeg" },
    { name: "Hyundai Tucson", price: "15,000 Rs", img: "/images/hyundai-tucson.jpeg" },
  ];

  return (
    <div className="w-full min-h-screen bg-black text-white">
      <div
        className="w-full h-[60vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.70), rgba(0,0,0,0.70)), url('/images/honda-civic.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl font-bold">Rent A Car Without Driver</h1>
      </div>

      <ServicesSection />
      <CarsGrid cars={cars} />
    </div>
  );
}
