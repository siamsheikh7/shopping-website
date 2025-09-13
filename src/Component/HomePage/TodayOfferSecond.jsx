import React from "react";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import offer_img_1 from "../../assets/watch.jpg";
import offer_img_2 from "../../assets/t-shirt-20.jpg";
import offer_img_3 from "../../assets/t-shirt-10.jpg";
import offer_img_4 from "../../assets/hot_img_2.jpg";

const products = [
  { id: 1, name: "Smart Watch", price: "3000tk", oldPrice: "4000tk", img: offer_img_1 },
  { id: 2, name: "Classic T-Shirt", price: "1200tk", oldPrice: "1600tk", img: offer_img_2 },
  { id: 3, name: "Casual T-Shirt", price: "1000tk", oldPrice: "1400tk", img: offer_img_3 },
  { id: 4, name: "Woman", price: "2500tk", oldPrice: "3200tk", img: offer_img_4 },
  { id: 5, name: "T-shirt", price: "2500tk", oldPrice: "3200tk", img: offer_img_4 },
  { id: 6, name: "Jacket", price: "2500tk", oldPrice: "3200tk", img: offer_img_4 },
];

const TodayOfferSecond = () => {
  return (
    <section className="bg-rose-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 0, // continuous flow
            disableOnInteraction: false,
          }}
          speed={4000} // control speed
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 10 },
            480: { slidesPerView: 1.5, spaceBetween: 15 },
            640: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 2.5, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
            1280: { slidesPerView: 4, spaceBetween: 20 },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="flex flex-col sm:flex-row bg-white rounded-2xl gap-4 sm:gap-5 shadow-md p-4 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="overflow-hidden rounded-xl flex-shrink-0">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full sm:w-24 h-24 sm:h-28 object-cover rounded-xl transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="text-md sm:text-lg font-semibold text-gray-700">
                    {product.name}
                  </h4>
                  <div className="flex justify-center sm:justify-start text-yellow-500 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-xs sm:text-sm"/>
                    ))}
                  </div>
                  <div className="flex justify-center sm:justify-start items-center gap-2 mt-2">
                    <h5 className="text-lg sm:text-xl font-bold text-rose-600">
                      {product.price}
                    </h5>
                    <h5 className="text-xs sm:text-sm text-gray-500 line-through">
                      {product.oldPrice}
                    </h5>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TodayOfferSecond;
