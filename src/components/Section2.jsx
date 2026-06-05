import React from "react";
import Abisekhimg from "../assets/abisekh.jpg";

const Section2 = () => {
  return (
    <section id="about" className="px-6 py-28 md:px-12 md:py-40 bg-black">

      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">

        {/* LEFT */}
        <div className="md:col-span-5">

          <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-yellow-500">
            01 — Biography
          </div>

          {/* IMAGE WRAPPER (UPGRADED LOOK) */}
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
            <img
              src={Abisekhimg}
              alt="Abhisekh Pun"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover grayscale transition-all duration-700 hover:grayscale-0 hover:scale-105"
            />
          </div>

          <div className="mt-4 text-[10px] font-mono uppercase tracking-[0.3em] text-gray-400">
            Sound Valley Records · Jhamsikhel · Lalitpur
          </div>

        </div>

        {/* RIGHT */}
        <div className="md:col-span-7 md:pt-20">

          <h2 className="text-4xl md:text-6xl font-light leading-tight text-white">
            A musician who learned the{" "}
            <span className="italic text-yellow-500">room</span> as carefully as the{" "}
            <span className="italic">song.</span>
          </h2>

          <div className="mt-10 space-y-6 text-base md:text-lg leading-relaxed text-gray-400">

            <p>
              Born in 1998, Abhisekh Pun came up through Kathmandu's small clubs and long load-ins —
              first as a guitarist, then as the person quietly making sure the mix works.
            </p>

            <p>
              Today he runs <span className="text-white">Sound Valley Records</span>,
              working across live sound, studio production, and music direction.
            </p>

            <p>
              His work blends jazz, indie, folk, and modern Nepali sound with strong discipline and live experience.
            </p>

          </div>

          {/* STATS (UPGRADED VISUAL SYSTEM) */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-8">

            {[
              ["08+", "Years touring"],
              ["120+", "Live shows"],
              ["05", "Countries toured"],
              ["∞", "Cables wrapped"],
            ].map((item, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-3xl md:text-4xl text-yellow-500 font-bold">
                  {item[0]}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">
                  {item[1]}
                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Section2;