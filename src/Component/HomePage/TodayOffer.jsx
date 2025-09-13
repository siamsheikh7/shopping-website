import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import hot_deal_1 from "../../assets/Hot_deal_1.jpg";
import hot_deal_2 from "../../assets/hot_img_2.jpg";
import hot_deal_3 from '../../assets/awesome_t-shirt.jpg';
import hot_deal_4 from '../../assets/t-shirt-8.jpg';
import hot_deal_5 from '../../assets/t-shirt-10.jpg';
import hot_deal_6 from '../../assets/t-shirt-20.jpg';
import { FaStar } from "react-icons/fa";

const TodayOffer = () => {
  const products = [
    {
      id: 1,
      name: "Makeup for Woman",
      img: hot_deal_1,
      price: "5000tk",
      oldPrice: "6000tk",
      rating: 5,
      views: 4,
    },
    {
      id: 2,
      name: "Premium Watch",
      img: hot_deal_2,
      price: "7000tk",
      oldPrice: "8500tk",
      rating: 5,
      views: 8,
    },
    {
      id: 3,
      name: "Men's T-Shirt",
      img: hot_deal_5,
      price: "1200tk",
      oldPrice: "1500tk",
      rating: 4,
      views: 10,
    },
    {
      id: 4,
      name: "t-shirt",
      img: hot_deal_4,
      price: "800tk",
      oldPrice: "1200tk",
      rating: 5,
      views: 20,
    },
    {
      id: 5,
      name: "Women’s Makeup Kit",
      img: hot_deal_5,
      price: "3000tk",
      oldPrice: "3500tk",
      rating: 5,
      views: 6,
    },
    {
      id: 6,
      name: "T-shrt",
      img: hot_deal_6,
      price: "2000tk",
      oldPrice: "3500tk",
      rating: 5,
      views: 8,
    },
  ];

  return (
    <section className="bg-rose-50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Title */}
        
        <h2 className="text-2xl font-bold mb-8 text-gray-800">
                  Today’s Special Offers
        </h2>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={2}       
          autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
          loop 
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 10 },
            480: { slidesPerView: 1, spaceBetween: 15 },
            640: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 2, spaceBetween: 20 },
            1280: { slidesPerView: 2, spaceBetween: 20 },
          }}         
          className="pb-12"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="md:flex group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-medium px-2 py-1 rounded-md">
                    Hot Deal
                  </span>
                </div>

                {/* Product Content */}
                <div className="p-5 text-center">
                  <h2 className="text-xl font-semibold text-zinc-800 mb-2">
                    {product.name}
                  </h2>

                  {/* Ratings */}
                  <div className="flex justify-center items-center mb-2 text-yellow-500">
                    {Array.from({ length: product.rating }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mb-2">
                    ({product.views} views)
                  </p>

                  {/* Price */}
                  <div className="mb-4">
                    <h5 className="text-lg font-bold text-rose-600">
                      {product.price}{" "}
                      <span className="line-through text-gray-400 text-sm ml-2">
                        {product.oldPrice}
                      </span>
                    </h5>
                  </div>

                  {/* Button */}
                  <a
                    href="#"
                    className="inline-block bg-gradient-to-r from-rose-500 to-rose-600 text-white px-6 py-2 rounded-lg shadow-md transition-all duration-300 group-hover:scale-105 hover:from-rose-600 hover:to-rose-700"
                  >
                    Buy Now
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TodayOffer;
