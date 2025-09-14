import React from 'react';
import background_img from '../../assets/product-background.jpg';

const AboutPageHero = () => {
  return (
    <section
      className="w-full h-[500px] bg-center bg-cover flex items-center justify-center text-center"
      style={{
        backgroundImage: `url(${background_img})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay */}
      <div className="bg-black/40 w-full h-full flex flex-col items-center justify-center px-10">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Where Shopping Meets Style and Savings
        </h1>
        <p className="mt-5 text-white max-w-2xl">
          Crafted from premium leather, this wallet ensures durability with timeless elegant design.this wallet ensures durability with timeless elegant design.
        </p>
        <button className="mt-10">
          <a
            href="#"
            className="bg-gradient-to-b from-rose-400 to-rose-500 px-6 py-2.5 text-lg rounded-lg text-white transition-all duration-300 hover:scale-105 hover:to-rose-600"
          >
            Get Started
          </a>
        </button>
      </div>
    </section>
  );
};

export default AboutPageHero;
