import React, { useState } from "react";
import { FaHeart, FaStar } from "react-icons/fa";
import { MdOutlineZoomOutMap } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "../../Pages/Context/CartContext";
import { products } from "../../assets/Products";
import { toast } from "react-hot-toast";


const OurAllProducts = () => {
  const { addToCarts } = useCart();
  const { addToCart } = useCart();
  const [zoomImg, setZoomImg] = useState(null);
  const [availabilityFilter, setAvailabilityFilter] = useState([]);
  const [brandFilter, setBrandFilter] = useState([]);
  const [collectionFilter, setCollectionFilter] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [sortBy, setSortBy] = useState("");
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
  addToCart(product);
  toast.success(`${product.name} added to cart!`, {
    
    position: 'top-center', // <-- Add this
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

  const toggleFilter = (filterState, setFilterState, value) => {
    if (filterState.includes(value)) {
      setFilterState(filterState.filter((f) => f !== value));
    } else {
      setFilterState([...filterState, value]);
    }
  };

 

  let filteredProducts = products.filter(
    (p) =>
      (availabilityFilter.length === 0 || availabilityFilter.includes(p.availability)) &&
      (brandFilter.length === 0 || brandFilter.includes(p.brand)) &&
      (collectionFilter.length === 0 || collectionFilter.includes(p.collection)) &&
      p.price >= priceRange[0] &&
      p.price <= priceRange[1]
  );

  if (sortBy === "priceLowHigh") filteredProducts.sort((a, b) => a.price - b.price);
  else if (sortBy === "priceHighLow") filteredProducts.sort((a, b) => b.price - a.price);
  else if (sortBy === "ratingHighLow") filteredProducts.sort((a, b) => b.rating - a.rating);
  else if (sortBy === "reviewsHighLow") filteredProducts.sort((a, b) => b.reviews - a.reviews);

  return (
    <section className="py-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full lg:w-1/3 h-[700px] bg-white shadow-md rounded-lg p-6">
          {/* Availability Filter */}
          <div className="mb-6">
            <h4 className="font-semibold text-lg mb-2">Availability</h4>
            {["In Stock", "Out Of Stock"].map((status) => (
              <label key={status} className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  checked={availabilityFilter.includes(status)}
                  onChange={() =>
                    toggleFilter(availabilityFilter, setAvailabilityFilter, status)
                  }
                  className="appearance-none w-4 h-4 border border-gray-300 rounded-sm checked:bg-rose-600 checked:border-rose-600 transition-all"
                />
                <p>{status}</p>
              </label>
            ))}
          </div>

          {/* Brand Filter */}
          <div className="mb-6">
            <h4 className="font-semibold text-lg mb-2">Brand</h4>
            {["Zara", "Gucci", "Apple", "MakeUp", "Phone", "T-Shirt"].map((brand) => (
              <label key={brand} className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  checked={brandFilter.includes(brand)}
                  onChange={() => toggleFilter(brandFilter, setBrandFilter, brand)}
                  className="appearance-none w-4 h-4 border border-gray-300 rounded-sm checked:bg-rose-600 checked:border-rose-600 transition-all"
                />
                <p>{brand}</p>
              </label>
            ))}
          </div>

          {/* Price Filter */}
          <div className="mb-6">
            <h4 className="font-semibold text-lg mb-2">Price</h4>
            <div className="flex items-center gap-2 flex-wrap">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                className="border rounded-lg px-2 py-1 w-20"
              />
              <span>-</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                className="border rounded-lg px-2 py-1 w-20"
              />
            </div>
            <input
              type="range"
              min="0"
              max="20000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
              className="w-full mt-3 accent-rose-500"
            />
          </div>

          {/* Collection Filter */}
          <div>
            <h4 className="font-semibold text-lg mb-2">Collection</h4>
            {["Summer", "Winter", "Autumn", "Spring"].map((season) => (
              <label key={season} className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  checked={collectionFilter.includes(season)}
                  onChange={() =>
                    toggleFilter(collectionFilter, setCollectionFilter, season)
                  }
                  className="appearance-none w-4 h-4 border border-gray-300 rounded-sm checked:bg-rose-600 checked:border-rose-600 transition-all"
                />
                <p>{season}</p>
              </label>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="w-full lg:w-2/3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
            <h5 className="text-lg font-semibold">{filteredProducts.length} Products</h5>

            <div className="flex items-center gap-6">
              {/* Cart Icon */}
              

              {/* Sort */}
              <div className="flex items-center gap-2">
                <p>Sort By:</p>
                <select
                  className="border rounded-lg px-3 py-2"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="">Default</option>
                  <option value="priceLowHigh">Price: Low to High</option>
                  <option value="priceHighLow">Price: High to Low</option>
                  <option value="ratingHighLow">Rating: High to Low</option>
                  <option value="reviewsHighLow">Reviews: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {filteredProducts.slice(0, 12).map((product) => (
              <motion.div
                key={product.id}
                className="relative bg-white shadow-md rounded-lg p-4 group overflow-hidden cursor-pointer"
                whileHover={{ scale: 1.03, boxShadow: "0px 10px 20px rgba(0,0,0,0.15)" }}
              >
                <div className="absolute top-3 right-3 bg-rose-500 text-white text-sm px-2 py-1 rounded-md">
                  -{product.offer}%
                </div>
                <motion.div
                  className="absolute top-3 left-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.button
                    className="p-2 bg-white rounded-full shadow hover:text-rose-500"
                    whileHover={{ scale: 1.2 }}
                  >
                    <FaHeart />
                  </motion.button>
                  <motion.button
                    className="p-2 bg-white rounded-full shadow hover:text-rose-500"
                    whileHover={{ scale: 1.2 }}
                    onClick={() => setZoomImg(product.img)}
                  >
                    <MdOutlineZoomOutMap />
                  </motion.button>
                </motion.div>
                <motion.img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-40 sm:h-48 object-contain mb-4"
                  whileHover={{ scale: 1.05 }}
                />
                {/* Product Name as Link */}
                <Link
                  to={`/product/${product.id}`}
                  className="text-lg font-medium text-gray-800 hover:text-gray-600 hover:scale-105 cursor-pointer transition block mb-1"
                >
                  {product.name}
                </Link>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={i < product.rating ? "text-yellow-500" : "text-gray-300"}
                    />
                  ))}
                  <p className="text-gray-500 text-sm ml-2">({product.reviews} reviews)</p>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <h5 className="text-lg font-bold text-rose-600">${product.price}</h5>
                  <h6 className="line-through text-gray-400">${product.oldPrice}</h6>
                </div>
                <motion.button
                  className="mt-5 w-full"
                  onClick={() => handleAddToCart(product)}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="bg-gradient-to-b from-rose-400 to-rose-500 px-4 py-2.5 text-lg rounded-lg text-white transition-all duration-300 hover:scale-105 hover:to-rose-600 block text-center cursor-pointer">
                    Add to Cart
                  </span>
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Zoom Modal */}
      <AnimatePresence>
        {zoomImg && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative bg-white p-4 rounded-xl shadow-lg max-w-full w-[600px]"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <button
                className="absolute top-3 left-3 text-2xl text-gray-700 hover:text-rose-500"
                onClick={() => setZoomImg(null)}
              >
                <IoMdClose />
              </button>
              <img
                src={zoomImg}
                alt="Zoomed Product"
                className="w-full max-h-[80vh] object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default OurAllProducts;
