import React from "react";

const Section7 = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/10 px-6 py-28 md:px-12 md:py-40 bg-black">

      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">

        {/* LEFT SIDE */}
        <div className="md:col-span-6">

          <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-yellow-500">
            05 — Booking
          </div>

          <h2 className="mt-4 text-5xl md:text-7xl font-light leading-[0.95] text-white">
            Let's make a <span className="italic text-yellow-500">record.</span><br />
            Or a <span className="italic">tour.</span>
          </h2>

          <p className="mt-8 max-w-md text-gray-400 leading-relaxed">
            Available for live sound, studio sessions, production management,
            collaborations and artist management. Based in Kathmandu — touring worldwide.
          </p>

          {/* LINKS */}
          <div className="mt-12 space-y-4 font-mono text-sm">

            {[
              { label: "Instagram", value: "@your_handle", href: "#" },
              { label: "Email", value: "example@email.com", href: "mailto:example@email.com" },
              { label: "Facebook", value: "/your.profile", href: "#" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="group flex justify-between border-b border-white/10 pb-4 hover:bg-white/5 px-2 transition"
              >

                <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 group-hover:text-yellow-500 transition">
                  {item.label}
                </span>

                <span className="text-gray-300 group-hover:text-white transition">
                  {item.value}
                  <span className="text-yellow-500 ml-1 group-hover:translate-x-1 inline-block transition">
                    ↗
                  </span>
                </span>

              </a>
            ))}

            <div className="flex justify-between border-b border-white/10 pb-4 px-2">
              <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">
                Studio
              </span>
              <span className="text-gray-300">
                Sound Valley · Jhamsikhel
              </span>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE (FORM) */}
        <form className="md:col-span-6 md:pl-12 md:border-l md:border-white/10">

          {/* GLASS PANEL */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

            <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-gray-400">
              Inquiry
            </div>

            <div className="mt-8 space-y-7">

              {/* NAME */}
              <div>
                <label className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-3 w-full border-b border-white/10 bg-transparent py-3 outline-none text-white placeholder:text-gray-600 focus:border-yellow-500 transition"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@band.com"
                  className="mt-3 w-full border-b border-white/10 bg-transparent py-3 outline-none text-white placeholder:text-gray-600 focus:border-yellow-500 transition"
                />
              </div>

              {/* PROJECT TYPE */}
              <div>
                <label className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500">
                  Project Type
                </label>

                <div className="mt-3 flex flex-wrap gap-2">
                  {["Touring", "Live Sound", "Studio", "Collab", "Management"].map(
                    (item, i) => (
                      <button
                        key={i}
                        type="button"
                        className="border border-white/10 px-3 py-2 text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400 hover:border-yellow-500 hover:text-yellow-500 transition"
                      >
                        {item}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <label className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500">
                  Tell me about it
                </label>

                <textarea
                  rows="4"
                  placeholder="Dates, venue, what you're chasing…"
                  className="mt-3 w-full border-b border-white/10 bg-transparent py-3 outline-none text-white placeholder:text-gray-600 focus:border-yellow-500 transition"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="group w-full bg-yellow-500 py-4 text-[11px] font-mono uppercase tracking-[0.3em] text-black hover:bg-white transition flex justify-center gap-2 rounded-lg"
              >
                Send Signal
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>

            </div>

          </div>

        </form>

      </div>

    </section>
  );
};

export default Section7;