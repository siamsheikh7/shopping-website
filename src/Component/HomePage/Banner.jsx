import React from "react";
import Background_img from "../../assets/Banner_1.jpg";

const Banner = () => {
  return (
    <section
      className="relative w-full h-[300px] md:h-[300px] lg:h-[300px] overflow-hidden mt-15"
    >
      {/* Background Image */}
      <img
        src={Background_img}
        alt="Banner"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"  // <-- Lazy load for faster initial render
      />

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto h-full px-6 flex items-center">
        <div className="flex w-full h-full items-center gap-10">
          {/* Left side - 50% Off */}
          <div className="flex-shrink-0 flex items-center h-full">
            <h1 className="text-white font-bold md:font-extrabold md:-rotate-90 tracking-widest text-[4rem] md:text-[6rem] lg:text-[6rem] leading-none">
              50%
            </h1>
          </div>

          {/* Right side - Banner content */}
          <div className="flex flex-col justify-center max-w-2xl text-white text-center md:text-left h-full">
            <h1 className="text-lg md:text-3xl lg:text-4xl font-bold leading-snug drop-shadow-md">
              Exclusive Shopping Deals: Save More Today on Fashion and Accessories
            </h1>
            <p className="mt-2 md:mt-4 text-[12px] md:text-sm text-white leading-relaxed">
              Discover unbeatable shopping deals on fashion, gadgets, and accessories. Shop today to enjoy massive savings, premium quality products, and exciting limited-time discounts just for you.
            </p>
            <button className="mt-6 self-center md:self-start">
              <a
                href="#"
                className="bg-gradient-to-b from-rose-400 to-rose-500 px-6 py-3 text-lg md:text-xl rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105 hover:to-rose-600 shadow-lg"
              >
                Choice Product
              </a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
