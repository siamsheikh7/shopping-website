import React, { memo } from 'react';
import hero_img from '../../assets/hero.png';

const Hero = () => {
  return (
    <section className='bg-rose-50 pt-52 md:pt-20'>
      <div className='max-w-6xl md:min-h-screen mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center gap-0 md:gap-0'>
        
        {/* Left Content */}
        <div className='flex-1 flex flex-col items-center md:items-start text-center md:text-left'>
          <p className='px-3 py-1 rounded-2xl bg-rose-300 text-zinc-800 text-sm sm:text-base'>
            Your Best Products...
          </p>
          <h1 className='text-3xl sm:text-4xl md:text-5xl mt-5 font-semibold tracking-wide text-zinc-800 leading-snug sm:leading-snug md:leading-tight'>
            Find Everything You <br className='hidden sm:block'/> Need Online with <br className='hidden sm:block'/> Quality
          </h1>
          <p className='text-zinc-600 mt-4 sm:mt-6 text-sm sm:text-base md:text-base max-w-md sm:max-w-lg md:max-w-xl'>
            Discover a seamless online shopping experience with trendy fashion, electronics, groceries, and lifestyle products. Enjoy unbeatable prices, secure payments.
          </p>
          <button className='mt-5'>
            <a href="#" className='bg-gradient-to-b from-rose-400 to-rose-500 px-4 py-2.5 sm:px-5 sm:py-3 text-sm sm:text-lg rounded-lg text-white transition-all duration-300 hover:scale-105 hover:to-rose-600 inline-block'>
              Get Started
            </a>
          </button>
        </div>

        {/* Right Image */}
        <div className='flex-1 flex justify-center md:justify-end'>
          <img 
            src={hero_img} 
            alt="Hero" 
            className='w-full max-w-sm sm:max-w-md md:max-w-full object-contain' 
            loading="lazy" // <-- Lazy load for faster initial page rendering
          />
        </div>
      </div>
    </section>
  );
};

export default memo(Hero); // memo prevents unnecessary re-renders
