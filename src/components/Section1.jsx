import React from "react";
import bgImage from "../assets/music1.jpg";

const Section1 = () => {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between px-10 text-white">

        {/* LEFT CONTENT */}
        <div className="max-w-2xl">

          <p className="text-lg md:text-xl tracking-[0.3em] uppercase text-gray-300">
            Kathmandu
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mt-4 leading-tight">
            SOUND.
            <br />
            MUSIC. MOVEMENT.
          </h1>

          <p className="mt-6 text-gray-300 max-w-lg">
            Musician, Live Engineer, Studio Engineer & Creative Professional from Nepal.
            Building the room the music lives in.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">

            <button className="bg-blue-600 px-6 py-3 rounded hover:bg-blue-700 transition">
              View Portfolio
            </button>

            <button className="border border-white px-6 py-3 rounded hover:bg-white hover:text-black transition">
              Tour & Projects
            </button>

            <a
              href="#contact"
              className="px-6 py-3 border-b border-white hover:text-gray-300 transition"
            >
              CONTACT
            </a>

          </div>

        </div>

        {/* RIGHT BOX */}
        <div className="mt-10 md:mt-0 bg-white/10 backdrop-blur-md p-6 rounded-lg max-w-sm">

          <h2 className="text-xl font-semibold mb-2">
            About This Website
          </h2>

          <p className="text-gray-200">
            Learn music step by step with structured lessons, real-world
            production experience, and live sound engineering concepts.
          </p>

        </div>

      </div>
    </section>
  );
};

export default Section1;