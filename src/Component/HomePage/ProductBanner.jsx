import React from 'react';
import Background_img from "../../assets/Banner_1.jpg";

const ProductBanner = () => {
  return (
    <section className="w-full mt-20">
      <div
        className="relative w-full h-[200px] md:h-[300px] lg:h-[300px] flex items-center"
        style={{
          backgroundImage: `url(${Background_img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay for better readability */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 flex justify-end items-center">
          <div className="text-white max-w-lg">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Best T-shirt Collection
            </h1>
            <p className="mt-4 text-sm md:text-base lg:text-lg">
              Discover our best T-shirt collection featuring stylish, comfortable,
              premium fabrics designed for everyday wear.
            </p>
            <button className="mt-6">
              <a
                href="#"
                className="bg-gradient-to-b from-rose-400 to-rose-500 px-6 py-3 text-base md:text-lg rounded-lg text-white font-medium shadow-md transition-all duration-300 hover:scale-105 hover:to-rose-600"
              >
                Get Started
              </a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductBanner;
