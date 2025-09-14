import React from "react";
import Background_img from "../../assets/Banner_1.jpg";

const Banner = () => {
  return (
    <section className="relative w-full overflow-hidden mt-10">
      {/* Background Image */}
      <img
        src={Background_img}
        alt="Banner"
        className="w-full h-[300px] sm:h-[300px] md:h-[300px] lg:h-[400px] object-cover"
        loading="lazy"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70"></div>

      {/* Content */}
      <div className="absolute inset-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-center h-full gap-6 md:gap-16">
        
        {/* Left side - 50% Off */}
        <div className="text-center md:text-left">
          <h1 className="text-white font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none md:-rotate-12 animate-bounce">
            50%
          </h1>
          <p className="text-white font-semibold text-sm sm:text-base md:text-lg mt-2 md:mt-4">
            OFF ON ALL COLLECTIONS
          </p>
        </div>

        {/* Right side - Banner content */}
        <div className="text-center md:text-left max-w-md md:max-w-lg">
          <h2 className="text-white font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight mb-2 drop-shadow-lg">
            Exclusive Deals on Fashion & Accessories
          </h2>
          <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed mb-4">
            Shop today to get massive discounts on trending products. Limited-time offer for premium quality items!
          </p>
          <a
            href="#"
            className="inline-block bg-gradient-to-r from-rose-500 to-rose-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:scale-105 hover:from-rose-600 hover:to-rose-700 transition-all duration-300"
          >
            Shop Now
          </a>
        </div>

      </div>
    </section>
  );
};

export default Banner;
