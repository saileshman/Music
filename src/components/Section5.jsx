import React from "react";

const disciplines = [
  "Sound Valley Records",
  "Front of House",
  "Studio Recording",
  "Monitor Engineering",
  "Mixing",
  "Live Production",
  "Touring",
  "Music Direction",
  "Guitar",
  "Artist Management",
  "Festival Production",
  "Analog Systems",
  "Digital Systems",
];

const Section5 = () => {
  return (
    <section className="border-y border-white/10 bg-black px-6 py-24 md:px-12 md:py-32">

      <div className="mx-auto max-w-7xl">

        {/* TITLE */}
        <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-yellow-500">
          03 — Disciplines
        </div>

        {/* GRID */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 border-y border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">

          {disciplines.map((item, index) => (
            <div
              key={index}
              className="group flex items-center justify-between px-4 py-6 transition-all duration-300 hover:bg-white/5"
            >

              {/* LEFT SIDE */}
              <div className="flex items-center gap-6">

                <span className="text-xs font-mono text-yellow-500/70 group-hover:text-yellow-500 transition">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-xl md:text-2xl font-light text-gray-200 group-hover:text-white transition">
                  {item}
                </span>

              </div>

              {/* RIGHT ARROW */}
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500 group-hover:text-yellow-500 transition transform group-hover:translate-x-1">
                ↗
              </span>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Section5;