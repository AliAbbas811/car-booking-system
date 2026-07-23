import { FaCar, FaHeart, FaSuitcase, FaPlaneDeparture } from "react-icons/fa";

export default function ServicesSection() {
  const services = [
    {
      icon: <FaCar size={35} />,
      title: "Chauffeur Service",
      desc: "Enjoy professional, stress-free travel with an experienced driver."
    },
    {
      icon: <FaHeart size={35} />,
      title: "Self-Drive Cars",
      desc: "Choose from a wide range of vehicles for personal trips."
    },
    {
      icon: <FaSuitcase size={35} />,
      title: "On Trip",
      desc: "Cars for low budget trips and wide selection according to your needs."
    },
    {
      icon: <FaPlaneDeparture size={35} />,
      title: "Airport Transfers",
      desc: "Reliable airport to city pick & drop services."
    },
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
      {services.map((s, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <div className="bg-red-500 text-white p-4 rounded-full">
            {s.icon}
          </div>
          <h3 className="font-bold text-xl">{s.title}</h3>
          <p className="text-gray-300 text-sm">{s.desc}</p>
        </div>
      ))}
    </div>
  );
}
