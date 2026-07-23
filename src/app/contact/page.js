"use client";

import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [make, setmake] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message,make }),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      alert("Message sent successfully!");

      // Clear form
      setName("");
      setEmail("");
      setMessage("");
      setmake("");

    } catch (error) {
      console.error(error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-black text-white">

      <div
        className="w-full h-[60vh] flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.70), rgba(0,0,0,0.70)), url('/images/civic.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl font-bold drop-shadow-lg">Contact Us</h1>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">

        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>

          <p>
            <strong>Address:</strong><br />
            <a
              href="https://www.google.com/maps/place/295-Q,+Phase+2,+DHA+Lahore"
              target="_blank"
              className="underline hover:text-yellow-400"
            >
              Office # 295, Block Q, Commercial DHA Phase 2, Lahore
            </a>
          </p>

          <p>
            <strong>Email:</strong><br />
            <a
              href="mailto:info@rentacarlahore.net"
              className="underline hover:text-yellow-400"
            >
              info@rentacarlahore.net
            </a>
          </p>

          <p>
            <strong>Phone:</strong><br />
            <a href="tel:+923008499507" className="underline hover:text-yellow-400">
              3456789
            </a>
            <br />
            <a href="tel:+923218499507" className="underline hover:text-yellow-400">
              123455789
            </a>
          </p>

          <p>
            <strong>Working Hours:</strong> 24/7
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 flex flex-col gap-4"
        >
          <h2 className="text-2xl font-bold text-center">Send a Message</h2>

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 rounded bg-white/20 border border-white/30 text-white"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded bg-white/20 border border-white/30 text-white"
            required
          />

          <textarea
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="p-3 rounded bg-white/20 border border-white/30 text-white"
            rows={4}
            required
          ></textarea>
          <input
            type="text"
            placeholder="make"
            value={make}
            onChange={(e) => setmake(e.target.value)}
            className="p-3 rounded bg-white/20 border border-white/30 text-white"
           
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-yellow-500 transition disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
