import React from "react";

const Section3 = () => {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-black px-6 py-28 md:py-40">

      {/* subtle glow background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black"></div>

      <div className="relative mx-auto max-w-5xl text-center">

        {/* QUOTE */}
        <div className="text-4xl md:text-6xl lg:text-7xl italic leading-tight text-white">

          <span className="text-yellow-500">“</span>

          The job isn't to make it loud. The job is to make it{" "}

          <span className="text-yellow-500">feel</span>{" "}

          like the first time you ever heard it.

          <span className="text-yellow-500">”</span>

        </div>

        {/* AUTHOR */}
        <div className="mt-10 text-[10px] font-mono uppercase tracking-[0.4em] text-gray-500">
          — A. Pun, FOH Notebook
        </div>

        {/* decorative line */}
        <div className="mx-auto mt-8 h-[1px] w-24 bg-yellow-500/40"></div>

      </div>

    </section>
  );
};

export default Section3;