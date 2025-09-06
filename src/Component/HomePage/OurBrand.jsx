import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-10">
          {/* Left Title */}
          <div className="w-1/4">
            <h2 className="text-2xl font-bold text-gray-800">Our Brands</h2>
            <p className="text-gray-500 text-sm mt-2">
              Trusted partners and global brands we collaborate with.
            </p>
          </div>

          {/* Right Side Swiper */}
          <div className="w-3/4">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={8}
              loop={true}
              autoplay={{ delay: 2000, disableOnInteraction: false }}
              breakpoints={{
                320: { slidesPerView: 2 },
                480: { slidesPerView: 3 },
                640: { slidesPerView: 4 },
                768: { slidesPerView: 5 },
                1024: { slidesPerView: 8 },
              }}
            >
              {brands.map((brand, index) => (
                <SwiperSlide key={index}>
                  <div className="flex justify-center items-center p-2">
                    <img
                      src={brand}
                      alt={`Brand ${index + 1}`}
                      className="w-20 h-20 object-contain hover:scale-110 transition-transform duration-300"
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

export default OurBrand;
