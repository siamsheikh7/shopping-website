import React, { memo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import brand_img_1 from "../../assets/Brand_1.png";
import brand_img_2 from "../../assets/Brand_2.png";
import brand_img_3 from "../../assets/brand-3.png";
import brand_img_4 from "../../assets/Brand_4.png";
import brand_img_5 from "../../assets/Brand_5.png";
import brand_img_6 from "../../assets/Brand_6.png";
import brand_img_7 from "../../assets/Brand_7.png";
import brand_img_8 from "../../assets/Brand_8.png";
import brand_img_9 from "../../assets/Brand_9.png";
import brand_img_10 from "../../assets/Brand_10.png";

const brands = [
  brand_img_1,
  brand_img_2,
  brand_img_3,
  brand_img_4,
  brand_img_5,
  brand_img_6,
  brand_img_7,
  brand_img_8,
  brand_img_9,
  brand_img_10,
];

const OurBrand = () => {
  return (
    <section className="border-y-2 mt-20 border-gray-200 py-10 bg-rose-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10">
          
          {/* Left Title */}
          <div className="w-full md:w-1/4 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Our Brands
            </h2>
            <p className="text-gray-500 text-sm sm:text-base mt-2">
              Trusted partners and global brands we collaborate with.
            </p>
          </div>

          {/* Right Side Swiper */}
          <div className="w-full md:w-3/4">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={15}
              slidesPerView={2}
              loop={true}
              autoplay={{ delay: 2000, disableOnInteraction: false }}
              breakpoints={{
                320: { slidesPerView: 2, spaceBetween: 10 },
                480: { slidesPerView: 3, spaceBetween: 15 },
                640: { slidesPerView: 4, spaceBetween: 15 },
                768: { slidesPerView: 5, spaceBetween: 20 },
                1024: { slidesPerView: 6, spaceBetween: 20 },
                1280: { slidesPerView: 8, spaceBetween: 20 },
              }}
            >
              {brands.map((brand, index) => (
                <SwiperSlide key={index}>
                  <div className="flex justify-center items-center p-2">
                    <img
                      src={brand}
                      alt={`Brand ${index + 1}`}
                      loading="lazy" // lazy loading applied
                      className="w-16 sm:w-20 h-16 sm:h-20 object-contain hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(OurBrand); // memo to prevent unnecessary re-renders
