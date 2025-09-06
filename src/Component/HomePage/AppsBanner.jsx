import React from "react";
import appImg from "../../assets/apps.png";

const AppsBanner = () => {
  return (
    <section className="w-full mt-20 h-[230px] bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400">
      <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between">
        
        {/* Left Side - App Image */}
        <div className="flex-shrink-0 flex items-center">
          <img
            src={appImg}
            alt="App"
            className="h-[290px] w-auto object-contain"
          />
        </div>

        {/* Right Side - Info + Button (Centered Vertically & Horizontally) */}
        <div className="flex-1 flex flex-col items-center justify-center text-white">
          <h2 className="text-2xl font-bold mb-2">Download Our App</h2>
          <p className="text-sm mb-4 max-w-md text-center">
            Get the best shopping experience with our mobile app. Fast,
            convenient, and always at your fingertips.
          </p>
          <button className="bg-white cursor-pointer text-rose-600 hover:bg-gray-100 px-5 py-2 rounded-lg shadow-md transition">
            Download Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default AppsBanner;
