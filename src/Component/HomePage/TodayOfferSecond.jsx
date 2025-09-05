import React from "react";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import offer_img_1 from "../../assets/watch.jpg";
import offer_img_2 from "../../assets/t-shirt-20.jpg";
import offer_img_3 from "../../assets/t-shirt-10.jpg";
import offer_img_4 from "../../assets/hot_img_2.jpg";

const products = [
  {
    id: 1,
    name: "Smart Watch",
    price: "3000tk",
    oldPrice: "4000tk",
    img: offer_img_1,
  },
  {
    id: 2,
    name: "Classic T-Shirt",
    price: "1200tk",
    oldPrice: "1600tk",
    img: offer_img_2,
  },
  {
    id: 3,
    name: "Casual T-Shirt",
    price: "1000tk",
    oldPrice: "1400tk",
    img: offer_img_3,
  },
  {
    id: 4,
    name: "Woman",
    price: "2500tk",
    oldPrice: "3200tk",
    img: offer_img_4,
  },
  {
    id: 5,
    name: "T-shirt",
    price: "2500tk",
    oldPrice: "3200tk",
    img: offer_img_4,
  },
  {
    id: 6,
    name: "Jacket",
    price: "2500tk",
    oldPrice: "3200tk",
    img: offer_img_4,
  },
];

const TodayOfferSecond = () => {
  return (
    <section className="bg-rose-50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <Swiper
          modules={[Autoplay]}
                    spaceBetween={30}
                    slidesPerView={4}
                    loop={true}
                    autoplay={{
                      delay: 0, // continuous flow
                      disableOnInteraction: false,
                      
                    }}
                    speed={4000} // control speed (higher = slower scroll)
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="flex bg-white rounded-2xl gap-5 shadow-md p-4 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-25 object-cover rounded-xl transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="">
                  <h4 className="text-lg font-semibold text-gray-700">
                    {product.name}
                  </h4>
                  <div className="flex text-yellow-500 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <h5 className="text-xl font-bold text-rose-600">
                      {product.price}
                    </h5>
                    <h5 className="text-sm text-gray-500 line-through">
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
