import React from 'react';
import category_1 from '../../assets/Category_img.jpg';
import category_2 from '../../assets/Category_img_2.jpg';
import category_3 from '../../assets/category_ing_3.jpg';
import category_4 from '../../assets/makeup.jpg';
import category_5 from '../../assets/watch.jpg';
import category_6 from '../../assets/T-shirt.jpg';

const Category = () => {
  return (
    <section className="bg-rose-50 py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center">
          <h2 className="md:text-5xl text-[2rem] font-bold">
            Shop by <span className="text-rose-600">Category</span>
          </h2>
          <div className="w-28 h-1 bg-rose-600 md:mt-5 mt-3 mx-auto"></div>
        </div>

        {/* First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          
          {/* Card 1 */}
          <div className="relative group overflow-hidden rounded-2xl shadow-md max-w-sm mx-auto">
            <img
              src={category_1}
              alt="Electronics"
              className="w-full h-60 md:h-64 lg:h-72 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-5">
              <h3 className="text-xl font-semibold mb-2">Electronics</h3>
              <p className="text-sm mb-3 text-center">
                Electronics empower modern life with innovative devices.
              </p>
              <a
                href="#"
                className="bg-white text-rose-600 px-3 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                See More
              </a>
            </div>
          </div>

          
          <div className="relative group overflow-hidden rounded-2xl shadow-md max-w-sm mx-auto">
            <img
              src={category_2}
              alt="Clothes"
              className="w-full h-60 md:h-64 lg:h-72 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-5">
              <h3 className="text-xl font-semibold mb-2">Clothes</h3>
              <p className="text-sm mb-3 text-center">
                Clothes provide comfort, protection, and style, reflecting personality.
              </p>
              <a
                href="#"
                className="bg-white text-rose-600 px-3 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                See More
              </a>
            </div>
          </div>

          
          <div className="relative group overflow-hidden rounded-2xl shadow-md max-w-sm mx-auto">
            <img
              src={category_3}
              alt="Devices"
              className="w-full h-60 md:h-64 lg:h-72 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-5">
              <h3 className="text-xl font-semibold mb-2">Devices</h3>
              <p className="text-sm mb-3 text-center">
                Devices simplify daily tasks, offering efficiency, connectivity, and convenience.
              </p>
              <a
                href="#"
                className="bg-white text-rose-600 px-3 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                See More
              </a>
            </div>
          </div>
        </div>

      
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          
          
          <div className="relative group overflow-hidden rounded-2xl shadow-md max-w-sm mx-auto">
            <img
              src={category_4}
              alt="Woman's MakeUp"
              className="w-full h-60 md:h-64 lg:h-72 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-5">
              <h3 className="text-xl font-semibold mb-2">Woman's MakeUp</h3>
              <p className="text-sm mb-3 text-center">
                Women’s makeup enhances natural beauty, boosts confidence.
              </p>
              <a
                href="#"
                className="bg-white text-rose-600 px-3 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                See More
              </a>
            </div>
          </div>

          
          <div className="relative group overflow-hidden rounded-2xl shadow-md max-w-sm mx-auto">
            <img
              src={category_5}
              alt="Premium Watch"
              className="w-full h-60 md:h-64 lg:h-72 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-5">
              <h3 className="text-xl font-semibold mb-2">Premium Watch</h3>
              <p className="text-sm mb-3 text-center">
                Premium watches symbolize elegance and precision, combining luxury design.
              </p>
              <a
                href="#"
                className="bg-white text-rose-600 px-3 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                See More
              </a>
            </div>
          </div>

          
          <div className="relative group overflow-hidden rounded-2xl shadow-md max-w-sm mx-auto">
            <img
              src={category_6}
              alt="Man's T-Shirt"
              className="w-full h-60 md:h-64 lg:h-72 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-5">
              <h3 className="text-xl font-semibold mb-2">Man's T-Shirt</h3>
              <p className="text-sm mb-3 text-center">
                Men’s T-shirts offer comfort and casual style, made from soft fabrics.
              </p>
              <a
                href="#"
                className="bg-white text-rose-600 px-3 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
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
