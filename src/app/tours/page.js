import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function ToursPage() {
  const tours = [
    {
      title: "Badshahi Mosque",
      location: "Lahore",
      description:
        "The Badshahi Mosque (Imperial Mosque) is Lahore’s most famous landmark, commissioned by Aurangzeb in 1671 and completed in 1673. It is the second largest mosque in Pakistan and South Asia, and the fifth largest mosque in the world.",
      image: "/images/Badshahi Mosque.jpg",
      contactLink: "#",
    },
    {
      title: "Wagah Border Flag Lowering Ceremony",
      location: "Lahore",
      description:
        "Evening flag lowering ceremony at Wagah Border. Soldiers from both sides coordinate the lowering of the flags. A spectacle attracting both local and international tourists.",
      image: "/images/Wagah.jpeg",
      contactLink: "#",
    },
    {
      title: "Shalimar Gardens",
      location: "Lahore",
      description:
        "Shalimar Gardens inspired by Persian and Mughal architecture, located near Baghbanpura along the Grand Trunk Road. One of Lahore's historical Mughal gardens.",
      image: "/images/Shalimar Gardens.jpeg",
      contactLink: "#",
    },
    {
      title: "Minar-e-Pakistan",
      location: "Lahore",
      description:
        "Minar-e-Pakistan is a public monument in Iqbal Park. Foundation laid in 1960, completed in 1968. It marks the site where Lahore Resolution was passed. Visitors can enjoy panoramic views.",
      image: "/images/Minar-e-Pakistan.jpeg",
      contactLink: "#",
    },
    {
      title: "Naran, Kaghan Valley",
      location: "Khyber Pakhtunkhwa",
      description:
        "Naran is a scenic town in upper Kaghan Valley, attracting tourists, trekkers, and photographers. It is the base for visiting Lake Saif-ul-Malook, Lalazar, Babusar, and surrounding valleys.",
      image: "/images/Naran.jpeg",
      contactLink: "#",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Top Header Image */}
      <section className="w-full bg-black text-white px-0 mx-0">
        <div
          className="w-full h-[60vh] flex items-center justify-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/images/civic.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-yellow-400 drop-shadow-lg text-center px-4">
            Tours & Attractions
          </h1>
        </div>
      </section>

      {/* Tours List */}
      <div className="bg-black text-white py-16 px-0 mx-0">
        {tours.map((tour, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row items-center gap-6 mb-12 bg-gray-900 p-6 rounded-2xl shadow-2xl border border-gray-700 hover:scale-105 transition-transform duration-300 w-full"
          >
            <Image
              src={tour.image}
              alt={tour.title}
              width={400}
              height={250}
              className="rounded-xl object-cover border border-gray-600 shadow-lg flex-shrink-0"
            />
            <div className="flex-1 px-4 md:px-6">
              <h2 className="text-2xl font-bold text-yellow-400 mb-2">{tour.title}</h2>
              <p className="text-gray-400 italic mb-2">{tour.location}</p>
              <p className="text-gray-300 mb-4">{tour.description}</p>
             <Link
  href="/contact"
  className="inline-block bg-yellow-400 text-black px-5 py-3 rounded-xl font-semibold hover:bg-yellow-500 transition"
>
  Contact Now
</Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
