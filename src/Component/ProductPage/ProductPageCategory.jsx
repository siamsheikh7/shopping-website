import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { FaHeart, FaStar } from "react-icons/fa";
import { MdOutlineZoomOutMap } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { FaArrowRightLong } from "react-icons/fa6";

import product_img_1 from "../../assets/product-2.png";
import product_img_2 from "../../assets/product-15.png";
import product_img_3 from "../../assets/product-16.png";
import product_img_4 from "../../assets/product-17.png";
import product_img_5 from "../../assets/product-18.png";
import product_img_6 from "../../assets/product-24.png";
import product_img_7 from "../../assets/product-25.png";
import product_img_8 from "../../assets/product-37.png";
import product_img_9 from "../../assets/product-40.png";
import product_img_10 from "../../assets/product-43.png";
const products = [
  {
    id: 1,
    name: "Luxury Office Chair",
    price: 5000,
    oldPrice: 6000,
    img: product_img_1,
    reviews: 43,
  },
  {
    id: 2,
    name: "Modern Desk Lamp",
    price: 2500,
    oldPrice: 3200,
    img: product_img_2,
    reviews: 28,
  },
  {
    id: 3,
    name: "Ergonomic Table",
    price: 8500,
    oldPrice: 9500,
    img: product_img_3,
    reviews: 51,
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 1200,
    oldPrice: 1800,
    img: product_img_4,
    reviews: 67,
  },
  {
    id: 5,
    name: "Noise Cancelling",
    price: 7000,
    oldPrice: 8200,
    img: product_img_5,
    reviews: 89,
  },
  {
    id: 6,
    name: "Stylish Backpack",
    price: 1800,
    oldPrice: 2400,
    img: product_img_6,
    reviews: 36,
  },
  {
    id: 7,
    name: "Gaming Keyboard",
    price: 3500,
    oldPrice: 4200,
    img: product_img_7,
    reviews: 72,
  },
  {
    id: 8,
    name: "Wireless Mouse",
    price: 900,
    oldPrice: 1500,
    img: product_img_8,
    reviews: 24,
  },
  {
    id: 9,
    name: "4K Monitor",
    price: 15000,
    oldPrice: 17000,
    img: product_img_9,
    reviews: 95,
  },
  {
    id: 10,
    name: "Portable Speaker",
    price: 4200,
    oldPrice: 5000,
    img: product_img_10,
    reviews: 64,
  },
];


const ProductPageCategory = () => {
  const [zoomImg, setZoomImg] = useState(null);

  return (
    <section className="py-10 mt-15">
      <div className="max-w-6xl mx-auto px-6">
        <div className=" flex justify-between">
        <h5 className="text-2xl font-semibold mb-6 text-gray-800">
          Our Top Selling This Week
        </h5>
        <div className="flex gap-2 items-center hover:scale-105 transition-all duration-300">
            <a href="#">See All products</a>
            <span><FaArrowRightLong /></span>

        </div>
        
        </div>

        <Swiper
          modules={[ Autoplay]}
          spaceBetween={20}
          slidesPerView={5}
          
          autoplay={{ delay: 3000 }}
          
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="relative bg-white shadow-lg rounded-xl p-4 group">
                {/* Icons top right */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition">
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

                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-40 object-contain mb-4"
                />

                <h1 className="text-lg text-center font-medium">{product.name}</h1>
                <div className="flex items-center justify-center gap-1 text-yellow-500 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                  
                </div>
                <p className="text-gray-500 items-center justify-center text-center text-sm ml-2">
                    ({product.reviews} reviews)
                  </p>

                <div className="flex items-center justify-center gap-3 mt-2">
                  <h5 className="text-lg font-bold text-rose-600">
                    ${product.price}
                  </h5>
                  <h6 className="line-through text-gray-400">
                    ${product.oldPrice}
                  </h6>
                </div>

                <button className="mt-5 w-full">
                  <a
                    href="#"
                    className="bg-gradient-to-b from-rose-400 to-rose-500 px-4 py-2.5 text-lg rounded-lg text-white items-center transition-all duration-300 hover:scale-105 hover:to-rose-600 block text-center"
                  >
                    Add Cart
                  </a>
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Zoom Modal */}
      {zoomImg && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="relative bg-white p-4 rounded-xl shadow-lg max-w-3xl">
            <button
              className="absolute top-3 left-3 text-2xl text-gray-700 hover:text-rose-500"
              onClick={() => setZoomImg(null)}
            >
              <IoMdClose />
            </button>
            <img
              src={zoomImg}
              alt="Zoomed Product"
              className="w-[600px] max-h-[80vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductPageCategory;
