import React from "react";

function Navbar() {
  const navItems = ["ABOUT", "WORK", "CONTACT", "SERVICES"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-7">
      
      {/* Container */}
      <div className="flex items-center justify-between">
        
        {/* Logo */}
        <h1
          className="
            text-white
            text-2xl
            md:text-3xl
            font-semibold
            tracking-[-0.04em]
            cursor-pointer
            mix-blend-difference
          "
          style={{ fontFamily: '"Big Shoulders", sans-serif' }}
        >
          Safeer Zaid
        </h1>

        {/* Nav */}
        <div className="flex items-center gap-6 md:gap-10">
          {navItems.map((item, index) => (
            <div
              key={index}
              className="
                group
                relative
                h-6
                overflow-hidden
                cursor-pointer
              "
              style={{ fontFamily: '"Big Shoulders", sans-serif' }}
            >
              {/* Rolling Text */}
              <div
                className="
                  flex
                  flex-col
                  transition-transform
                  duration-500
                  ease-[cubic-bezier(0.76,0,0.24,1)]
                  group-hover:-translate-y-1/2
                "
              >
                <span
                  className="
                    text-[1.05rem]
                    md:text-[1.15rem]
                    font-light
                    leading-6
                    tracking-[0.08em]
                    text-white/85
                  "
                >
                  {item}
                </span>

                <span
                  className="
                    text-[1.05rem]
                    md:text-[1.15rem]
                    font-light
                    leading-6
                    tracking-[0.08em]
                    text-white
                  "
                >
                  {item}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Bottom Border */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-white/5" />
    </nav>
  );
}

export default Navbar;