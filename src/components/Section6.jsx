import React from "react";

const bands = [
  { name: "Cobweb", role: "FOH / Mon" },
  { name: "Swoopna Suman & The Asters", role: "FOH / Mon" },
  { name: "Trishna Gurung & Collab", role: "FOH / Mon" },
  { name: "Jindabaad", role: "FOH / Mon" },
  { name: "Los Ktm Gatos", role: "Guitarist" },
  { name: "Cover Solution", role: "Guitarist" },
  { name: "Ankit Shrestha Trio", role: "FOH / Mon" },
  { name: "Jhuma Limbu and Friends", role: "FOH / Mon" },
  { name: "Phosphenes", role: "FOH / Mon" },
  { name: "सरल", role: "Guitarist" },
  { name: "Kta Haru", role: "FOH / Mon" },
];

const festivals = [
  "AFK 2023 · World Music Day · FOH",
  "KatJazz Music Festival",
  "Bhoomi Festival · Janakpur",
  "Drum Jatra",
  "KatJazz Sessions",
  "Wabisabi Album Launch",
];

const touring = [
  { country: "Nepal", desc: "National tour" },
  { country: "Dubai", desc: "UAE residency" },
  { country: "Qatar", desc: "Doha" },
  { country: "India", desc: "Multi-city" },
  { country: "United Kingdom", desc: "London + regional" },
  { country: "Japan", desc: "Multi-city" },
  { country: "Australia", desc: "Multi-city" },
];

const Section6 = () => {
  return (
    <section className="px-6 py-28 md:px-12 md:py-40 bg-black">

      <div className="mx-auto max-w-7xl">

        {/* TITLE */}
        <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-yellow-500">
          04 — Tour & Projects
        </div>

        <h2 className="mt-4 text-4xl md:text-6xl font-light text-white">
          The map, by way of{" "}
          <span className="italic text-yellow-500">load-in.</span>
        </h2>

        {/* GRID */}
        <div className="mt-20 grid gap-14 md:grid-cols-12">

          {/* BANDS */}
          <div className="md:col-span-5">

            <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500">
              Bands & Artists
            </div>

            <ul className="mt-6 space-y-3">

              {bands.map((b, i) => (
                <li
                  key={i}
                  className="group flex items-center justify-between border-b border-white/10 pb-4 transition hover:bg-white/5 px-2"
                >

                  <span className="text-lg md:text-xl text-gray-200 group-hover:text-white transition">
                    {b.name}
                  </span>

                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500 group-hover:text-yellow-500 transition">
                    {b.role}
                  </span>

                </li>
              ))}

            </ul>
          </div>

          {/* FESTIVALS */}
          <div className="md:col-span-4">

            <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500">
              Festivals & Events
            </div>

            <ul className="mt-6 space-y-3">

              {festivals.map((f, i) => (
                <li
                  key={i}
                  className="border-b border-white/10 pb-4 text-lg text-gray-300 hover:text-white transition hover:bg-white/5 px-2"
                >
                  {f}
                </li>
              ))}

            </ul>
          </div>

          {/* TOURING */}
          <div className="md:col-span-3">

            <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500">
              Touring
            </div>

            <ul className="mt-6 space-y-3">

              {touring.map((t, i) => (
                <li
                  key={i}
                  className="border-b border-white/10 pb-4 px-2 hover:bg-white/5 transition"
                >

                  <div className="text-lg text-white">
                    {t.country}
                  </div>

                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500">
                    {t.desc}
                  </div>

                </li>
              ))}

            </ul>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Section6;