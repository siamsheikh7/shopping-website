import React from "react";
import appImg from "../../assets/apps.png";

const AppsBanner = () => {
  return (
    <section className="w-full mt-20 bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between py-6 md:py-0">

        {/* Left Side - App Image */}
        <div className="flex-shrink-0 w-full md:w-auto flex items-center justify-center md:justify-start mt-4 md:mt-0">
          <img
            src={appImg}
            alt="App"
            className="h-[180px] sm:h-[220px] md:h-[230px] lg:h-[260px] w-auto object-contain"
            loading="lazy"  // <-- Lazy load image for faster initial render
          />
        </div>

        {/* Right Side - Info + Button */}
        <div className="flex-1 flex flex-col items-center md:items-start justify-center text-white text-center md:text-left px-2 sm:px-4 md:px-0">
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2">
            Download Our App
          </h2>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg mb-4 max-w-xs sm:max-w-sm md:max-w-md">
            Get the best shopping experience with our mobile app. Fast, convenient, and always at your fingertips.
          </p>
          <button className="bg-white cursor-pointer text-rose-600 hover:bg-gray-100 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg shadow-md transition text-sm sm:text-base md:text-base lg:text-lg">
            Download Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default AppsBanner;
