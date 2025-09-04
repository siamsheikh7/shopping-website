import React from 'react';
import category_1 from '../../assets/Category_img.jpg';
import category_2 from '../../assets/Category_img_2.jpg';
import category_3 from '../../assets/category_ing_3.jpg';
import category_4 from '../../assets/makeup.jpg';
import category_5 from '../../assets/watch.jpg';
import category_6 from '../../assets/T-shirt.jpg';


const Category = () => {
  return (
    <section className="bg-rose-50 py-30">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="md:text-5xl text-[2.5rem] font-bold">
            Shop by <span className="text-rose-600">Category</span>
          </h2>
          <div className="w-32 h-1 bg-rose-600 md:mt-6 mt-4 mx-auto"></div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {/* Card 1 */}
          <div className="relative group overflow-hidden rounded-2xl shadow-md">
            <img
              src={category_1}
              alt="Electronics"
              className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-6">
              <h3 className="text-2xl font-semibold mb-3">Electronics</h3>
              <p className="text-sm mb-4 text-center">
                Electronics empower modern life with innovative devices, enhancing communication, entertainment, healthcare, and productivity every day.
              </p>
              <a
                href="#"
                className="bg-white text-rose-600 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md">
                See More
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative group overflow-hidden rounded-2xl shadow-md">
            <img
              src={category_2}
              alt="Clothes"
              className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-6">
              <h3 className="text-2xl font-semibold mb-3">Clothes</h3>
              <p className="text-sm mb-4 text-center">
                Clothes provide comfort, protection, and style, reflecting personality and culture while adapting to seasons and lifestyle needs.
              </p>
              <a
                href="#"
               className="bg-white text-rose-600 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md">
                See More
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative group overflow-hidden rounded-2xl shadow-md">
            <img
              src={category_3}
              alt="Devices"
              className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-6">
              <h3 className="text-2xl font-semibold mb-3">Devices</h3>
              <p className="text-sm mb-4 text-center">
                Devices simplify daily tasks, offering efficiency, connectivity, and convenience through smart technology in modern life.
              </p>
              <a
                href="#"
               className="bg-white text-rose-600 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md">
                See More
              </a>
            </div>
          </div>
        </div>

         {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {/* Card 1 */}
          <div className="relative group overflow-hidden rounded-2xl shadow-md">
            <img
              src={category_4}
              alt="Electronics"
              className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-6">
              <h3 className="text-2xl font-semibold mb-3">Woman's MakeUp</h3>
              <p className="text-sm mb-4 text-center">
                Women’s makeup enhances natural beauty, boosts confidence, and expresses personal style with products designed for skin, eyes, lips, and overall appearance.
              </p>
              <a
                href="#"
               className="bg-white text-rose-600 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md">
                See More
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative group overflow-hidden rounded-2xl shadow-md">
            <img
              src={category_5}
              alt="Clothes"
              className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-6">
              <h3 className="text-2xl font-semibold mb-3">Premium Watch</h3>
              <p className="text-sm mb-4 text-center">
                Premium watches symbolize elegance and precision, combining luxury design, durability, and craftsmanship, while reflecting personality, professionalism, and timeless sophistication in every occasion.
              </p>
              <a
                href="#"
               className="bg-white text-rose-600 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md">
                See More
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative group overflow-hidden rounded-2xl shadow-md">
            <img
              src={category_6}
              alt="Devices"
              className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-6">
              <h3 className="text-2xl font-semibold mb-3">Man's T-Shirt</h3>
              <p className="text-sm mb-4 text-center">
              Men’s T-shirts offer comfort and casual style, made from soft fabrics, versatile for daily wear, layering, and expressing fashion preferences effortlessly.
              </p>
              <a
                href="#"
              className="bg-white text-rose-600 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md">
                See More
              </a>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
};

export default Category;
