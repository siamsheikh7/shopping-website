import React, { memo } from "react";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Full array of images (same as your original code)
import brand_img_1 from '../../assets/Brand_1.png';
import brand_img_2 from '../../assets/Brand_2.png';
import brand_img_3 from '../../assets/brand-3.png';
import brand_img_4 from '../../assets/Brand_4.png';
import brand_img_5 from '../../assets/Brand_5.png';
import brand_img_6 from '../../assets/Brand_6.png';
import brand_img_7 from '../../assets/Brand_7.png';
import brand_img_8 from '../../assets/Brand_8.png';
import brand_img_9 from '../../assets/Brand_9.png';
import brand_img_10 from '../../assets/Brand_10.png';
import brand_img_11 from '../../assets/product-37.png';
import brand_img_12 from '../../assets/product-43.png';
import brand_img_13 from '../../assets/product-40.png';
import brand_img_14 from '../../assets/product-2.png';
import brand_img_15 from '../../assets/product-3.png';
import brand_img_16 from '../../assets/product-4.png';
import brand_img_17 from '../../assets/product-36.png';
import brand_img_18 from '../../assets/product-42.png';
import brand_img_19 from '../../assets/product-31.png';
import brand_img_20 from '../../assets/product-15.png';
import brand_img_21 from '../../assets/product-16.png';
import brand_img_22 from '../../assets/product-17.png';
import brand_img_23 from '../../assets/product-26.png';
import brand_img_24 from '../../assets/product-34.png';
import brand_img_25 from '../../assets/product-29.png';

// Full brands array (same as original)
const brands = [
  {
    id: 1,
    name: "Apple",
    products: 1200,
    rating: 5,
    brandImg: brand_img_2,
    bottomImgs: [brand_img_11, brand_img_12, brand_img_13],
  },
  {
    id: 2,
    name: "Samsung",
    products: 980,
    rating: 4,
    brandImg: brand_img_3,
    bottomImgs: [brand_img_14, brand_img_15, brand_img_16],
  },
  {
    id: 3,
    name: "Nike",
    products: 1500,
    rating: 5,
    brandImg: brand_img_4,
    bottomImgs: [brand_img_17, brand_img_18, brand_img_19],
  },
  {
    id: 4,
    name: "Adidas",
    products: 1100,
    rating: 4,
    brandImg: brand_img_5,
    bottomImgs: [brand_img_20, brand_img_21, brand_img_22],
  },
  {
    id: 5,
    name: "Sony",
    products: 890,
    rating: 4,
    brandImg: brand_img_6,
    bottomImgs: [brand_img_23, brand_img_24, brand_img_25],
  },
  {
    id: 6,
    name: "Gucci",
    products: 600,
    rating: 5,
    brandImg: brand_img_1,
    bottomImgs: [brand_img_14, brand_img_15, brand_img_16],
  },
  {
    id: 7,
    name: "Zara",
    products: 750,
    rating: 4,
    brandImg: brand_img_7,
    bottomImgs: [brand_img_11, brand_img_12, brand_img_13],
  },
  {
    id: 8,
    name: "Rolex",
    products: 450,
    rating: 5,
    brandImg: brand_img_8,
    bottomImgs: [brand_img_20, brand_img_21, brand_img_22],
  },
  {
    id: 9,
    name: "LG",
    products: 900,
    rating: 4,
    brandImg: brand_img_9,
    bottomImgs: [brand_img_17, brand_img_18, brand_img_19],
  },
  {
    id: 10,
    name: "Dell",
    products: 670,
    rating: 4,
    brandImg: brand_img_10,
    bottomImgs: [brand_img_14, brand_img_15, brand_img_16],
  },
];

const Brand = () => {
  return (
    <section className="pt-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Popular <span className="text-rose-600">Brands</span>
        </h2>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={3}
          pagination={{ clickable: true }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {brands.map((brand) => (
            <SwiperSlide key={brand.id}>
              <div className="border rounded-xl shadow-md p-5 bg-white">
                {/* Top Section */}
                <div className="flex items-center gap-4">
                  <div className="w-20 h-16 flex items-center justify-center bg-gray-100 rounded-md overflow-hidden">
                    <img
                      src={brand.brandImg}
                      alt={brand.name}
                      className="object-contain h-full w-full"
                      loading="lazy" // <-- Lazy load for fast rendering
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{brand.name}</h3>
                    <p className="text-sm text-gray-500">
                      ({brand.products} Products)
                    </p>
                    <div className="flex text-yellow-500">
                      {[...Array(brand.rating)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Product Images */}
                <div className="mt-5 flex justify-center gap-3">
                  {brand.bottomImgs.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt="product"
                      className="w-20 h-20 object-cover rounded-md shadow-sm hover:scale-105 transition-transform"
                      loading="lazy" // <-- Lazy load
                    />
                  ))}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default memo(Brand); // memo for performance
