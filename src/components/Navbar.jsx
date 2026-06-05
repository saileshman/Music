function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10 text-white px-6 py-4 flex items-center justify-between">

      {/* LOGO */}
      <div className="text-lg md:text-xl font-bold tracking-wide">
        Abhisekh <span className="text-yellow-500 italic">Pun</span>
      </div>

      {/* LINKS */}
      <div className="hidden md:flex gap-8 text-sm tracking-[0.2em] uppercase text-gray-300">

        <a href="#work" className="hover:text-yellow-500 transition">Work</a>
        <a href="#about" className="hover:text-yellow-500 transition">About</a>
        <a href="#tour" className="hover:text-yellow-500 transition">Tour</a>
        <a href="#contact" className="hover:text-yellow-500 transition">Contact</a>

      </div>

      {/* BUTTON */}
      <button className="border border-yellow-500 text-yellow-500 px-4 py-2 text-xs tracking-[0.2em] uppercase hover:bg-yellow-500 hover:text-black transition">
        Book
      </button>

    </nav>
  );
}

export default Navbar;