import React from "react";

const BookingSticker = () => {
  return (
    <a
      href="#contact"
      aria-label="Bookings open — get in touch"
      className="fixed bottom-6 left-6 z-[100] group"
    >
      {/* ROTATING OUTER TEXT */}
      <div className="relative h-28 w-28 md:h-32 md:w-32 animate-spin-slow">

        <svg viewBox="0 0 200 200" className="h-full w-full">
          <defs>
            <path
              id="sticker-circle"
              d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
            />
          </defs>

          <text className="fill-yellow-500 font-mono text-[18px] uppercase tracking-[0.3em]">
            <textPath href="#sticker-circle" startOffset="0">
              Bookings Open · 2026 · Bookings Open · 2026 ·
            </textPath>
          </text>
        </svg>

      </div>

      {/* CENTER BUTTON */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">

        <div className="flex h-16 w-16 md:h-20 md:w-20 flex-col items-center justify-center rounded-full bg-yellow-500 text-black transition-transform group-hover:scale-110">

          <span className="font-display text-xl italic leading-none">
            Now
          </span>

          <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em]">
            Booking
          </span>

        </div>

      </div>
    </a>
  );
};

export default BookingSticker;