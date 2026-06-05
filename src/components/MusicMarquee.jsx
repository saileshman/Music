import React from "react";

const MusicMarquee = () => {
  const items = [
    "Front of House",
    "Studio Recording",
    "Touring",
    "Mixing",
    "Festival Production",
    "Music Direction",
  ];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-black py-6">

      {/* FADE LEFT */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black to-transparent z-10" />

      {/* FADE RIGHT */}
      <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-black to-transparent z-10" />

      {/* TRACK */}
      <div className="flex w-max animate-marquee whitespace-nowrap">

        {/* FIRST LOOP */}
        <div className="flex gap-16 px-8 text-2xl md:text-4xl tracking-wide text-gray-500">
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-3">
              {item} <span className="text-yellow-500">✦</span>
            </span>
          ))}
        </div>

        {/* SECOND LOOP (TRUE SEAMLESS) */}
        <div className="flex gap-16 px-8 text-2xl md:text-4xl tracking-wide text-gray-500">
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-3">
              {item} <span className="text-yellow-500">✦</span>
            </span>
          ))}
        </div>

      </div>
    </div>
  );
};

export default MusicMarquee;