import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const SingleProductView = () => {
  const [activeTab, setActiveTab] = useState("reviews");
  const [mainImg, setMainImg] = useState(
    "https://via.placeholder.com/500x350?text=Main+Image"
  );

  const subImages = [
    "https://via.placeholder.com/120x120?text=Side+1",
    "https://via.placeholder.com/120x120?text=Side+2",
    "https://via.placeholder.com/120x120?text=Side+3",
  ];

  return (
    <div className="pt-40 max-w-6xl mx-auto px-6">
      {/* Title */}
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold mb-10 text-gray-900"
      >
        🛒 Your Cart
      </motion.h1>

      {/* Product Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="grid md:grid-cols-2 gap-10 bg-white/70 backdrop-blur-xl shadow-xl rounded-2xl p-8 "
      >
        {/* Left - Product Gallery */}
        <div>
          {/* Main Image */}
          <motion.img
            key={mainImg}
            src={mainImg}
            alt="Main Product"
            className="w-full h-80 object-cover rounded-2xl shadow-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />

          {/* Sub Images */}
          <div className="flex gap-4 mt-5">
            {subImages.map((img, idx) => (
              <motion.img
                key={idx}
                src={img}
                alt={`Sub ${idx}`}
                className={`w-24 h-24 object-cover rounded-xl cursor-pointer shadow-md border-2 ${
                  mainImg === img ? "border-rose-500" : "border-transparent"
                }`}
                whileHover={{ scale: 1.1 }}
                onClick={() => setMainImg(img)}
              />
            ))}
          </div>
        </div>

        {/* Right - Product Info */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Luxury Memory Foam Chair
          </h2>
          <div className="flex items-center gap-4 mb-5">
            <span className="text-rose-600 text-3xl font-extrabold">$249</span>
            <span className="line-through text-gray-500 text-lg">$349</span>
          </div>
          <p className="text-gray-600 mb-6 leading-relaxed">
            This premium memory foam chair blends luxury with comfort. Ideal for
            gaming, office work, or cozy home setups. Built to last with an
            ergonomic design.
          </p>

          {/* Order Now Button */}
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            className="bg-gradient-to-r from-rose-600 to-rose-700 text-white px-8 py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 w-fit"
          >
            Order Now
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom Section with Tabs */}
      <div className="mt-12">
        {/* Tab Buttons */}
        <div className="flex gap-8 border-b border-gray-200 pb-3">
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-2 text-lg font-medium relative ${
              activeTab === "reviews"
                ? "text-rose-600 font-bold"
                : "text-gray-600"
            }`}
          >
            Reviews
            {activeTab === "reviews" && (
              <motion.div
                layoutId="underline"
                className="absolute left-0 bottom-0 w-full h-[3px] bg-rose-600 rounded-full"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab("description")}
            className={`pb-2 text-lg font-medium relative ${
              activeTab === "description"
                ? "text-rose-600 font-bold"
                : "text-gray-600"
            }`}
          >
            Description
            {activeTab === "description" && (
              <motion.div
                layoutId="underline"
                className="absolute left-0 bottom-0 w-full h-[3px] bg-rose-600 rounded-full"
              />
            )}
          </button>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-6"
        >
          {activeTab === "reviews" ? (
            <div className="space-y-5">
              {[1, 2, 3].map((review) => (
                <motion.div
                  key={review}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-50 p-5 rounded-xl shadow border"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <FaStar
                        key={idx}
                        className="text-yellow-400"
                        size={18}
                      />
                    ))}
                  </div>
                  <p className="text-gray-700">
                    {review === 1
                      ? "Absolutely love this chair! Super comfy and stylish."
                      : review === 2
                      ? "Amazing build quality, worth every cent!"
                      : "Best chair for long working hours. Highly recommended!"}
                  </p>
                  <span className="block text-sm text-gray-500 mt-2">
                    – User {review}
                  </span>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 p-6 rounded-xl shadow border">
              <h4 className="text-xl font-semibold mb-3 text-gray-900">
                Product Description
              </h4>
              <p className="text-gray-600 leading-relaxed">
                Crafted with high-density memory foam and durable leather,
                designed to improve posture and relieve stress. Its sleek design
                complements modern interiors. Perfect for both home and office
                spaces. Built to last, ensuring you enjoy comfort for years.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default SingleProductView;
