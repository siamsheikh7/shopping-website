import React, { useState, memo } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { products } from "../assets/Products";

// Memoized Review Card
const ReviewCard = memo(({ review, index }) => (
  <motion.div
    key={index}
    whileHover={{ scale: 1.02 }}
    className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 flex flex-col sm:flex-row sm:items-start gap-4"
  >
    <div className="flex-shrink-0">
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold text-lg sm:text-xl">
        {`U${index + 1}`}
      </div>
    </div>
    <div className="flex-1 text-center sm:text-left">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
        <h5 className="font-semibold text-gray-800">
          {index === 0
            ? "Alice Johnson"
            : index === 1
            ? "Michael Lee"
            : "Sophia Smith"}
        </h5>
        <span className="text-xs sm:text-sm text-gray-400">
          {index === 0
            ? "Sep 5, 2025"
            : index === 1
            ? "Aug 20, 2025"
            : "Jul 15, 2025"}
        </span>
      </div>
      <div className="flex justify-center sm:justify-start mb-3">
        {Array.from({ length: 5 }).map((_, idx) => (
          <FaStar
            key={idx}
            className={
              idx < (index === 1 ? 4 : 5) ? "text-yellow-400" : "text-gray-300"
            }
            size={16}
          />
        ))}
      </div>
      <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
        {index === 0
          ? "Absolutely love this chair! Super comfy, stylish, and perfect for long hours."
          : index === 1
          ? "Amazing build quality and very durable. Worth every cent!"
          : "Best chair for working or gaming. Highly recommended for everyone!"}
      </p>
    </div>
  </motion.div>
));

const SingleProductView = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id.toString() === id);
  const [activeTab, setActiveTab] = useState("reviews");
  const [mainImg, setMainImg] = useState(product?.img);
  const navigate = useNavigate();

  if (!product) {
    return (
      <div className="text-center py-20 text-xl font-semibold text-gray-700">
        Product not found.
      </div>
    );
  }

  const goToCart = () => navigate("/cart");

  return (
    <div className="pt-32 sm:pt-36 md:pt-40 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 bg-white/70 backdrop-blur-xl rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-100"
      >
        {/* Left - Images */}
        <div className="flex flex-col items-center">
          <motion.img
            key={mainImg}
            src={mainImg}
            alt="Main Product"
            loading="lazy"
            className="w-full max-w-md h-64 sm:h-80 object-cover rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
          {product.subImages && product.subImages.length > 0 && (
            <div className="flex flex-wrap justify-center gap-3 mt-5">
              {product.subImages.map((img, idx) => (
                <motion.img
                  key={idx}
                  src={img}
                  alt={`Sub ${idx}`}
                  loading="lazy"
                  className={`w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl cursor-pointer border-2 ${
                    mainImg === img ? "border-rose-500" : "border-gray-200"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setMainImg(img)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right - Product Info */}
        <div className="flex flex-col justify-center text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            {product.name}
          </h2>
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-5">
            <span className="text-2xl sm:text-3xl text-rose-600 font-extrabold">
              ${product.price}
            </span>
            <span className="line-through text-gray-500 text-lg">
              ${product.oldPrice}
            </span>
          </div>
          <div className="flex justify-center md:justify-start items-center mb-3">
            {[...Array(5)].map((_, idx) => (
              <FaStar
                key={idx}
                className={idx < product.rating ? "text-yellow-400" : "text-gray-300"}
                size={18}
              />
            ))}
            <span className="ml-2 text-gray-500 text-sm">
              ({product.reviews} Reviews)
            </span>
          </div>
          <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base">
            {product.description}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={goToCart}
            className="bg-gradient-to-r from-rose-600 to-rose-700 cursor-pointer text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 mx-auto md:mx-0"
          >
            Order Now
          </motion.button>
        </div>
      </motion.div>

      {/* Tabs Section */}
      <div className="mt-10 sm:mt-12">
        <div className="flex flex-wrap gap-6 justify-center md:justify-start border-b border-gray-200 pb-3">
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-2 text-lg font-medium relative ${
              activeTab === "reviews" ? "text-rose-600 font-bold" : "text-gray-600"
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
              activeTab === "description" ? "text-rose-600 font-bold" : "text-gray-600"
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
        <div className="mt-6">
          {activeTab === "reviews" ? (
            <div className="space-y-6">
              {[0, 1, 2].map((index) => (
                <ReviewCard key={index} review={index} index={index} />
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-100 text-center sm:text-left">
              <h4 className="text-lg sm:text-xl font-semibold mb-3 text-gray-900">
                Product Description
              </h4>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                Crafted with high-density memory foam and durable leather,
                designed to improve posture and relieve stress. Its sleek design
                complements modern interiors. Perfect for both home and office
                spaces. Built to last, ensuring you enjoy comfort for years.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SingleProductView;
