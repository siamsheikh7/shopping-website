import React, { useState, memo } from "react";
import product from '../../assets/Product';
import { FaHeart, FaStar } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { MdZoomOutMap } from "react-icons/md";
import { useCart } from "../../Pages/Context/CartContext";
import { toast } from "react-hot-toast";

const ProductComponent = () => {
  const { addToCart } = useCart();
  const categories = ["All", "Electronics", "T-Shirt", "Woman MakeUp", "Smart Watch"];
  const [activeTab, setActiveTab] = useState("All");
  const [zoomImg, setZoomImg] = useState(null);

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`, {
      position: 'top-center',
      style: {
        background: '#f43f5e',
        color: '#fff',
        borderRadius: '12px',
        padding: '12px 20px',
        fontWeight: '500',
        boxShadow: '0px 5px 15px rgba(0,0,0,0.2)',
      },
      duration: 2500,
    });
  };

  const filteredProducts =
    activeTab === "All"
      ? product
      : product.filter((p) => p.category === activeTab);

  return (
    <section className="bg-rose-50 mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center">
          <h2 className="md:text-5xl text-[2.5rem] font-bold">
            Our <span className="text-rose-600">Products</span>
          </h2>
          <div className="w-32 h-1 bg-rose-600 md:mt-6 mt-4 mx-auto"></div>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mt-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-5 py-2 text-lg cursor-pointer rounded-lg transition-all duration-300 ${
                activeTab === category
                  ? "bg-gradient-to-b from-rose-500 to-rose-600 text-white shadow-lg scale-105"
                  : "bg-rose-500 text-white hover:scale-105 transition-all duration-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
          {filteredProducts.slice(0, 8).map((product) => (
            <div
              key={product.id}
              className="relative group bg-white rounded-xl shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-lg min-w-[250px] min-h-[350px] flex flex-col"
            >
              <div className="absolute top-2 left-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <button className="bg-white cursor-pointer p-2 rounded-full shadow hover:bg-rose-50 transition-all duration-300">
                  <FaHeart className="text-red-500" />
                </button>
                <button className="bg-white cursor-pointer p-2 rounded-full shadow hover:bg-rose-50 transition-all duration-300">
                  <FaPlus className="text-green-500" />
                </button>
                <button
                  className="bg-white p-2 cursor-pointer rounded-full shadow hover:bg-rose-50 transition-all duration-300"
                  onClick={() => setZoomImg(product.img)}
                >
                  <MdZoomOutMap className="text-blue-500" />
                </button>
              </div>

              <img
                src={product.img}
                alt={product.name}
                loading="lazy" // lazy loading applied
                className="w-full h-48 object-cover flex-shrink-0"
              />
              <div className="p-4 text-center flex-grow flex flex-col justify-between">
                <h3 className="text-lg font-semibold">{product.name}</h3>

                <div className="flex justify-center items-center gap-1 mt-2">
                  {Array.from({ length: 5 }, (_, index) => (
                    <FaStar
                      key={index}
                      className={`${
                        index < product.rating ? "text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="text-gray-500 ml-2">({product.views} views)</span>
                </div>

                <div className="flex justify-center gap-2 mt-2">
                  <span className="text-rose-600 font-bold">{product.price}</span>
                  <span className="line-through text-gray-400">{product.oldPrice}</span>
                </div>

                <button
                  className="mt-4 bg-gradient-to-b from-rose-400 to-rose-500 px-4 py-2 rounded-lg cursor-pointer text-white text-sm transition-all duration-300 hover:scale-105 hover:to-rose-600"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {zoomImg && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setZoomImg(null)}
        >
          <img
            src={zoomImg}
            alt="Zoom"
            loading="lazy" // lazy loading applied
            className="max-w-[90%] max-h-[90%] rounded-lg shadow-lg"
          />
        </div>
      )}
    </section>
  );
};

export default memo(ProductComponent);
