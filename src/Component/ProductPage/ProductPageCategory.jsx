import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { FaHeart, FaStar } from "react-icons/fa";
import { MdOutlineZoomOutMap } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { FaArrowRightLong } from "react-icons/fa6";
import { useCart } from "../../Pages/Context/CartContext";
import cartProducts from "../../assets/cartproducts";

const ProductPageCategory = () => {
  const [zoomImg, setZoomImg] = useState(null);
  const { addToCart } = useCart();

  return (
    <section className="py-10 mt-15">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h5 className="text-lg md:text-2xl font-semibold text-gray-800">
            Our Top Selling This Week
          </h5>
          <div className="flex gap-2 text-[12px] md:text-xl items-center hover:scale-105 transition-all duration-300">
            <a href="#">See All Products</a>
            <FaArrowRightLong />
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={5} // default for large screens
          autoplay={{ delay: 3000 }}
          breakpoints={{
            0: { slidesPerView: 2 },   // mobile
            640: { slidesPerView: 3 }, // small tablets
            1024: { slidesPerView: 5 } // large screens
          }}
        >
          {cartProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="relative bg-white shadow-lg rounded-xl p-4 group">
                {/* Hover Icons */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                  <button className="p-2 bg-white rounded-full shadow hover:text-rose-500">
                    <FaHeart />
                  </button>
                  <button
                    className="p-2 bg-white rounded-full shadow hover:text-rose-500"
                    onClick={() => setZoomImg(product.img)}
                  >
                    <MdOutlineZoomOutMap />
                  </button>
                </div>

                {/* Product Image */}
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-40 object-contain mb-4"
                  loading="lazy" // Lazy loading for fast performance
                />

                {/* Product Info */}
                <h1 className="text-lg text-center font-medium">{product.name}</h1>
                <div className="flex items-center justify-center gap-1 text-yellow-500 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < product.rating ? "text-yellow-500" : "text-gray-300"} />
                  ))}
                </div>
                <p className="text-gray-500 text-center text-sm ml-2">
                  ({product.reviews} reviews)
                </p>

                {/* Price */}
                <div className="flex items-center justify-center gap-3 mt-2">
                  <h5 className="text-lg font-bold text-rose-600">${product.price}</h5>
                  <h6 className="line-through text-gray-400">${product.oldPrice}</h6>
                </div>

                {/* Add to Cart */}
                <button
                  className="mt-5 w-full bg-gradient-to-b from-rose-400 to-rose-500 text-white py-2.5 rounded-lg hover:scale-105 hover:to-rose-600 transition-all duration-300"
                  onClick={() => addToCart(product)}
                >
                  Add Cart
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Zoom Modal */}
      {zoomImg && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="relative bg-white p-4 rounded-xl shadow-lg max-w-3xl w-full">
            <button
              className="absolute top-3 left-3 text-2xl text-gray-700 hover:text-rose-500"
              onClick={() => setZoomImg(null)}
            >
              <IoMdClose />
            </button>
            <img
              src={zoomImg}
              alt="Zoomed Product"
              className="w-full max-h-[80vh] object-contain rounded-lg"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductPageCategory;
