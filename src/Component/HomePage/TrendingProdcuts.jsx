import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaStar, FaHeart } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import trendig_img_1 from "../../assets/product-35.png";
import trendig_img_2 from "../../assets/product-36.png";
import trendig_img_3 from "../../assets/product-37.png";
import trendig_img_4 from "../../assets/product-43.png";
import trendig_img_5 from "../../assets/product-9.png";
import trendig_img_7 from "../../assets/product-11.png";
import trendig_img_8 from "../../assets/product-14.png";

const TrendingProducts = () => {
  const products = [
    { id: 1, img: trendig_img_1, name: "Modern Chair", price: "$120" },
    { id: 2, img: trendig_img_2, name: "Luxury Sofa", price: "$450" },
    { id: 3, img: trendig_img_3, name: "Smart Table", price: "$200" },
    { id: 4, img: trendig_img_4, name: "Classic Lamp", price: "$80" },
    { id: 5, img: trendig_img_5, name: "Wood Cabinet", price: "$300" },
    { id: 6, img: trendig_img_7, name: "Stylish Bed", price: "$650" },
    { id: 7, img: trendig_img_8, name: "Decor Vase", price: "$50" },
  ];

  return (
    <section className="mt-20">
      <div className="max-w-6xl mx-auto px-6">
    
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-bold text-gray-800">
            Trending Products
          </h2>
          <a
            className="flex gap-2 items-center justify-center hover:scale-105 hover:text-rose-600 transition-all duration-300"
            href="#"
          >
            See All Products <FaArrowRightLong />
          </a>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={5}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
            reverseDirection: false,
          }}
           breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 10 },
            480: { slidesPerView: 2, spaceBetween: 15 },
            640: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 4, spaceBetween: 20 },
            1024: { slidesPerView: 5, spaceBetween: 20 },
            1280: { slidesPerView: 5, spaceBetween: 20 },
          }}
          loop={true}
          speed={1200}
          onReachEnd={(swiper) => {
            swiper.params.autoplay.reverseDirection =
              !swiper.params.autoplay.reverseDirection;
            swiper.autoplay.start();
          }}
          onReachBeginning={(swiper) => {
            swiper.params.autoplay.reverseDirection =
              !swiper.params.autoplay.reverseDirection;
            swiper.autoplay.start();
          }}
          className="pb-10"
        >
          {products.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="relative bg-white shadow-md rounded-2xl p-4 hover:shadow-2xl hover:scale-[1.02] transition-transform duration-300">           
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button className="p-2 cursor-pointer bg-white rounded-full shadow-md text-rose-600 hover:bg-rose-500 hover:text-white hover:scale-110 transition duration-300">
                    <FaHeart size={16} />
                  </button>
                  <button className="p-2 cursor-pointer bg-white rounded-full shadow-md text-rose-600 hover:bg-rose-500 hover:text-white hover:scale-110 transition duration-300">
                    <FaPlus size={16} />
                  </button>
                </div>               
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-40 object-contain mb-3 transform transition-transform duration-300 hover:scale-105"
                  />
                </div>                
                <h3 className="text-base font-semibold text-gray-700 mb-2">
                  {item.name}
                </h3>             
                <div className="flex items-center gap-1 text-yellow-400 text-sm mb-2">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <span className="text-gray-500 text-xs ml-2">
                    (10 reviews)
                  </span>
                </div>            
                <p className="text-rose-600 font-bold">{item.price}</p>                
                <button className="mt-5 w-full">
                  <a
                    href="#"
                    className="block text-center bg-gradient-to-b from-rose-400 to-rose-500 px-4 py-2.5 text-lg rounded-lg text-white transition-all duration-300 hover:scale-105 hover:from-rose-500 hover:to-rose-600"
                  >
                    Buy Now
                  </a>
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TrendingProducts;
