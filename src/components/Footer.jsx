import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-10 md:px-12">

      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">

        {/* LEFT NAME */}
        <div className="text-lg font-display text-white">
          Abhisekh{" "}
          <span className="italic text-yellow-500 hover:text-white transition">
            Pun
          </span>
        </div>

        {/* CENTER (OPTIONAL STYLE LINE) */}
        <div className="hidden md:block text-[10px] font-mono uppercase tracking-[0.4em] text-gray-600">
          Built with sound • silence • precision
        </div>

        {/* RIGHT COPYRIGHT */}
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500 text-left md:text-right leading-relaxed">
          © 2026 · Kathmandu / Lalitpur <br />
          All Frequencies Reserved
        </div>

      </div>

    </footer>
  );
};

export default Footer;