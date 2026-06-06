import React from "react";
import Moksh from "../assets/moksh.jpg"  // moksh img
import Nagoya from "../assets/nagyog&diamond.jpg"; // Nagoya
import MeetGreet from "../assets/meet&greet.jpg"; // meet&greet
import Livesesson from "../assets/livesesson.jpg"; // Livesesson
import Horns from "../assets/horn.jpg";

const Section4 = () => {
  return (
    <section id="work" className="px-6 py-28 md:px-12 md:py-40 bg-black">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="flex items-end justify-between gap-6">

          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-yellow-500">
              02 — Selected Works
            </div>

            <h2 className="mt-4 text-4xl md:text-6xl font-light text-white">
              Rooms, stages,{" "}
              <span className="italic text-yellow-500">moments.</span>
            </h2>
          </div>

          <div className="hidden md:block text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500">
            2019 — 2026
          </div>

        </div>

        {/* GRID */}
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-12 md:auto-rows-[240px]">

          {/* CARD TEMPLATE FUNCTION STYLE */}
          {[
            {
              col: "md:col-span-8 md:row-span-2",
              img: Moksh,
              title: "Moksh",
              tag: "Moksh · Jhamsikhel",
            },
            {
              col: "md:col-span-4",
              img: Nagoya,
              title: "Nagoya Diamond Hall",
              tag: "FOH · Japan",
            },
            {
              col: "md:col-span-4",
              img: Livesesson,
              title: "Live Session",
              tag: "Sound Valley Records",
            },
            {
              col: "md:col-span-5",
              img: MeetGreet,
              title: "Meet & Greet",
              tag: "Cobweb · UK",
            },
          ].map((item, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden rounded-xl border border-white/10 ${item.col} h-72 md:h-auto`}
            >

              {/* IMAGE */}
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:brightness-110"
              />

              {/* SOFT OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition" />

              {/* CONTENT */}
              <figcaption className="absolute bottom-0 left-0 p-6">

                <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-yellow-500">
                  {item.tag}
                </div>

                <div className="mt-1 text-xl md:text-2xl text-white">
                  {item.title}
                </div>

              </figcaption>

            </figure>
          ))}

          {/* VIDEO CARD (SPECIAL) */}
          <figure className="group relative overflow-hidden rounded-xl border border-white/10 md:col-span-7 h-72 md:h-auto">

            <video
              src="/assets/work-video.mp4"
              poster="/assets/work3.jpg"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition" />

            <figcaption className="absolute bottom-0 left-0 p-6">

              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-yellow-500">
                Sound Valley Records
              </div>

              <div className="mt-1 text-2xl text-white">
                Horns Session
              </div>

            </figcaption>

          </figure>

        </div>

      </div>

    </section>
  );
};

export default Section4;