import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // <-- Import useNavigate
import single_img_1 from '../assets/product-15.png';
import single_img_2 from '../assets/product-16.png';
import single_img_3 from '../assets/product-17.png';
import single_img_4 from '../assets/product-18.png';

const SingleProductView = () => {
  const [activeTab, setActiveTab] = useState("reviews");
  const [mainImg, setMainImg] = useState(single_img_1);
  const navigate = useNavigate(); // <-- Initialize navigate

  const subImages = [single_img_2, single_img_3, single_img_4];

  // Navigate to Cart
  const goToCart = () => {
    navigate("/cart"); // <-- Change route to cart
  };

  return (
    <div className="pt-40 max-w-6xl mx-auto px-6">
      {/* Product Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="grid md:grid-cols-2 gap-10 bg-white/70 backdrop-blur-xl rounded-2xl p-8 border border-gray-100"
      >
        {/* Left - Product Gallery */}
        <div>
          <motion.img
            key={mainImg}
            src={mainImg}
            alt="Main Product"
            className="w-full h-80 object-cover rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />

          <div className="flex gap-4 mt-5">
            {subImages.map((img, idx) => (
              <motion.img
                key={idx}
                src={img}
                alt={`Sub ${idx}`}
                className={`w-24 h-24 object-cover rounded-xl cursor-pointer border-2 ${
                  mainImg === img ? "border-rose-500" : "border-gray-200"
                }`}
                whileHover={{ scale: 1.05 }}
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
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={goToCart} // <-- Navigate on click
            className="bg-gradient-to-r from-rose-600 to-rose-700 cursor-pointer text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 w-fit"
          >
            Order Now
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom Section with Tabs */}
      <div className="mt-12">
        <div className="flex gap-8 border-b border-gray-200 pb-3">
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-2 text-lg cursor-pointer font-medium relative ${
              activeTab === "reviews"
                ? "text-rose-600 font-bold"
                : "text-gray-600"
            }`}
          >
            Reviews
            {activeTab === "reviews" && (
              <motion.div
                layoutId="underline"
                className="absolute cursor-pointer left-0 bottom-0 w-full h-[3px] bg-rose-600 rounded-full"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab("description")}
            className={`pb-2 text-lg cursor-pointer font-medium relative ${
              activeTab === "description"
                ? "text-rose-600 font-bold"
                : "text-gray-600"
            }`}
          >
            Description
            {activeTab === "description" && (
              <motion.div
                layoutId="underline"
                className="absolute cursor-pointer left-0 bottom-0 w-full h-[3px] bg-rose-600 rounded-full"
              />
            )}
          </button>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-6"
        >
          {activeTab === "reviews" ? (
            <div className="space-y-6">
              {[1, 2, 3].map((review) => (
                <motion.div
                  key={review}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col sm:flex-row sm:items-start gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold text-xl">
                      {`U${review}`}
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-gray-800">
                        {review === 1
                          ? "Alice Johnson"
                          : review === 2
                          ? "Michael Lee"
                          : "Sophia Smith"}
                      </h5>
                      <span className="text-sm text-gray-400">
                        {review === 1
                          ? "Sep 5, 2025"
                          : review === 2
                          ? "Aug 20, 2025"
                          : "Jul 15, 2025"}
                      </span>
                    </div>

                    <div className="flex items-center mb-3">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <FaStar
                          key={idx}
                          className={
                            idx < (review === 2 ? 4 : 5)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }
                          size={18}
                        />
                      ))}
                    </div>

                    <p className="text-gray-600 leading-relaxed">
                      {review === 1
                        ? "Absolutely love this chair! Super comfy, stylish, and perfect for long hours."
                        : review === 2
                        ? "Amazing build quality and very durable. Worth every cent!"
                        : "Best chair for working or gaming. Highly recommended for everyone!"}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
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
