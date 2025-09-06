import React, { useState } from "react";
import { FaHeart, FaStar } from "react-icons/fa";
import { MdOutlineZoomOutMap } from "react-icons/md";
import { IoMdClose } from "react-icons/io";

import product_img_1 from "../../assets/product-2.png";
import product_img_2 from "../../assets/product-15.png";
import product_img_3 from "../../assets/product-16.png";
import product_img_4 from "../../assets/product-17.png";
import product_img_5 from "../../assets/product-18.png";
import product_img_6 from "../../assets/product-24.png";
import product_img_7 from "../../assets/product-25.png";
import product_img_8 from "../../assets/product-37.png";
import product_img_9 from "../../assets/product-40.png";
import product_img_10 from "../../assets/product-43.png";
import product_img_11 from "../../assets/product-3.png";
import product_img_12 from "../../assets/product-4.png";
import product_img_13 from "../../assets/product-5.png";
import product_img_14 from "../../assets/product-6.png";
import product_img_15 from "../../assets/product-7.png";
import product_img_16 from "../../assets/product-9.png";
import product_img_17 from "../../assets/product-8.png";
import product_img_18 from "../../assets/product-10.png";
import product_img_19 from "../../assets/product-11.png";
import product_img_20 from "../../assets/product-12.png";
import product_img_21 from "../../assets/product-13.png";
import product_img_22 from "../../assets/product-14.png";
import product_img_23 from "../../assets/product-19.png";
import product_img_24 from "../../assets/product-20.png";
import product_img_25 from "../../assets/product-21.png";
import product_img_26 from "../../assets/product-22.png";
import product_img_27 from "../../assets/product-23.png";
import product_img_28 from "../../assets/product-26.png";
import product_img_29 from "../../assets/product-27.png";
import product_img_30 from "../../assets/product-28.png";
import product_img_31 from "../../assets/product-29.png";
import product_img_32 from "../../assets/product-30.png";
import product_img_33 from "../../assets/product-31.png";
import product_img_34 from "../../assets/product-32.png";
import product_img_35 from "../../assets/product-33.png";
import product_img_36 from "../../assets/product-34.png";
import product_img_37 from "../../assets/product-35.png";
import product_img_38 from "../../assets/product-36.png";

const products = [
  { id: 1, name: "Luxury Office Chair", img: product_img_1, price: 5000, oldPrice: 6000, reviews: 43, rating: 5, offer: 20, brand: "Zara", availability: "In Stock", collection: "Summer" },
  { id: 2, name: "Modern Desk Lamp", img: product_img_2, price: 2500, oldPrice: 3200, reviews: 28, rating: 4, offer: 15, brand: "Gucci", availability: "Out Of Stock", collection: "Winter" },
  { id: 3, name: "Ergonomic Table", img: product_img_3, price: 8500, oldPrice: 9500, reviews: 51, rating: 4, offer: 10, brand: "Apple", availability: "In Stock", collection: "Autumn" },
  { id: 4, name: "Smart Watch", img: product_img_4, price: 1200, oldPrice: 1800, reviews: 67, rating: 3, offer: 30, brand: "Apple", availability: "In Stock", collection: "Spring" },
  { id: 5, name: "Noise Cancelling", img: product_img_5, price: 7000, oldPrice: 8200, reviews: 89, rating: 5, offer: 25, brand: "Phone", availability: "In Stock", collection: "Winter" },
  { id: 6, name: "Stylish Backpack", img: product_img_6, price: 1800, oldPrice: 2400, reviews: 36, rating: 4, offer: 12, brand: "MakeUp", availability: "Out Of Stock", collection: "Summer" },
  { id: 7, name: "Gaming Keyboard", img: product_img_7, price: 3500, oldPrice: 4200, reviews: 72, rating: 5, offer: 18, brand: "Zara", availability: "In Stock", collection: "Autumn" },
  { id: 8, name: "Wireless Mouse", img: product_img_8, price: 900, oldPrice: 1500, reviews: 24, rating: 3, offer: 20, brand: "Gucci", availability: "In Stock", collection: "Spring" },
  { id: 9, name: "4K Monitor", img: product_img_9, price: 15000, oldPrice: 17000, reviews: 95, rating: 5, offer: 15, brand: "Apple", availability: "Out Of Stock", collection: "Winter" },
  { id: 10, name: "Portable Speaker", img: product_img_10, price: 4200, oldPrice: 5000, reviews: 64, rating: 4, offer: 22, brand: "Phone", availability: "In Stock", collection: "Summer" },
  { id: 11, name: "Casual T-Shirt", img: product_img_23, price: 1200, oldPrice: 1600, reviews: 31, rating: 4, offer: 10, brand: "T-Shirt", availability: "In Stock", collection: "Spring" },
  { id: 12, name: "Makeup Kit", img: product_img_24, price: 3000, oldPrice: 4000, reviews: 52, rating: 5, offer: 20, brand: "MakeUp", availability: "In Stock", collection: "Autumn" },
  { id: 13, name: "Luxury Office Chair", img: product_img_11, price: 5000, oldPrice: 6000, reviews: 43, rating: 5, offer: 20, brand: "Zara", availability: "In Stock", collection: "Summer" },
  { id: 14, name: "Modern Desk Lamp", img: product_img_12, price: 2500, oldPrice: 3200, reviews: 28, rating: 4, offer: 15, brand: "Gucci", availability: "Out Of Stock", collection: "Winter" },
  { id: 15, name: "Ergonomic Table", img: product_img_13, price: 8500, oldPrice: 9500, reviews: 51, rating: 4, offer: 10, brand: "Apple", availability: "In Stock", collection: "Autumn" },
  { id: 16, name: "Smart Watch", img: product_img_14, price: 1200, oldPrice: 1800, reviews: 67, rating: 3, offer: 30, brand: "Apple", availability: "In Stock", collection: "Spring" },
  { id: 17, name: "Noise Cancelling", img: product_img_15, price: 7000, oldPrice: 8200, reviews: 89, rating: 5, offer: 25, brand: "Phone", availability: "In Stock", collection: "Winter" },
  { id: 18, name: "Stylish Backpack", img: product_img_16, price: 1800, oldPrice: 2400, reviews: 36, rating: 4, offer: 12, brand: "MakeUp", availability: "Out Of Stock", collection: "Summer" },
  { id: 19, name: "Gaming Keyboard", img: product_img_17, price: 3500, oldPrice: 4200, reviews: 72, rating: 5, offer: 18, brand: "Zara", availability: "In Stock", collection: "Autumn" },
  { id: 20, name: "Wireless Mouse", img: product_img_18, price: 900, oldPrice: 1500, reviews: 24, rating: 3, offer: 20, brand: "Gucci", availability: "In Stock", collection: "Spring" },
  { id: 21, name: "4K Monitor", img: product_img_19, price: 15000, oldPrice: 17000, reviews: 95, rating: 5, offer: 15, brand: "Apple", availability: "Out Of Stock", collection: "Winter" },
  { id: 22, name: "Portable Speaker", img: product_img_20, price: 4200, oldPrice: 5000, reviews: 64, rating: 4, offer: 22, brand: "Phone", availability: "In Stock", collection: "Summer" },
  { id: 23, name: "Casual T-Shirt", img: product_img_21, price: 1200, oldPrice: 1600, reviews: 31, rating: 4, offer: 10, brand: "T-Shirt", availability: "In Stock", collection: "Spring" },
  { id: 24, name: "Makeup Kit", img: product_img_22, price: 3000, oldPrice: 4000, reviews: 52, rating: 5, offer: 20, brand: "MakeUp", availability: "In Stock", collection: "Autumn" },
  { id: 25, name: "Luxury Office Chair", img: product_img_37, price: 5000, oldPrice: 6000, reviews: 43, rating: 5, offer: 20, brand: "Zara", availability: "In Stock", collection: "Summer" },
  { id: 26, name: "Modern Desk Lamp", img: product_img_38, price: 2500, oldPrice: 3200, reviews: 28, rating: 4, offer: 15, brand: "Gucci", availability: "Out Of Stock", collection: "Winter" },
  { id: 27, name: "Ergonomic Table", img: product_img_25, price: 8500, oldPrice: 9500, reviews: 51, rating: 4, offer: 10, brand: "Apple", availability: "In Stock", collection: "Autumn" },
  { id: 28, name: "Smart Watch", img: product_img_26, price: 1200, oldPrice: 1800, reviews: 67, rating: 3, offer: 30, brand: "Apple", availability: "In Stock", collection: "Spring" },
  { id: 29, name: "Noise Cancelling", img: product_img_27, price: 7000, oldPrice: 8200, reviews: 89, rating: 5, offer: 25, brand: "Phone", availability: "In Stock", collection: "Winter" },
  { id: 30, name: "Stylish Backpack", img: product_img_28, price: 1800, oldPrice: 2400, reviews: 36, rating: 4, offer: 12, brand: "MakeUp", availability: "Out Of Stock", collection: "Summer" },
  { id: 31, name: "Gaming Keyboard", img: product_img_29, price: 3500, oldPrice: 4200, reviews: 72, rating: 5, offer: 18, brand: "Zara", availability: "In Stock", collection: "Autumn" },
  { id: 32, name: "Wireless Mouse", img: product_img_30, price: 900, oldPrice: 1500, reviews: 24, rating: 3, offer: 20, brand: "Gucci", availability: "In Stock", collection: "Spring" },
  { id: 33, name: "4K Monitor", img: product_img_31, price: 15000, oldPrice: 17000, reviews: 95, rating: 5, offer: 15, brand: "Apple", availability: "Out Of Stock", collection: "Winter" },
  { id: 34, name: "Portable Speaker", img: product_img_32, price: 4200, oldPrice: 5000, reviews: 64, rating: 4, offer: 22, brand: "Phone", availability: "In Stock", collection: "Summer" },
  { id: 35, name: "Casual T-Shirt", img: product_img_33, price: 1200, oldPrice: 1600, reviews: 31, rating: 4, offer: 10, brand: "T-Shirt", availability: "In Stock", collection: "Spring" },
  { id: 36, name: "Makeup Kit", img: product_img_34, price: 3000, oldPrice: 4000, reviews: 52, rating: 5, offer: 20, brand: "MakeUp", availability: "In Stock", collection: "Autumn" },
  { id: 37, name: "Luxury Office Chair", img: product_img_35, price: 5000, oldPrice: 6000, reviews: 43, rating: 5, offer: 20, brand: "Zara", availability: "In Stock", collection: "Summer" },
  { id: 38, name: "Modern Desk Lamp", img: product_img_36, price: 2500, oldPrice: 3200, reviews: 28, rating: 4, offer: 15, brand: "Gucci", availability: "Out Of Stock", collection: "Winter" },
];

const OurAllProducts = () => {
  const [zoomImg, setZoomImg] = useState(null);

  const [availabilityFilter, setAvailabilityFilter] = useState([]);
  const [brandFilter, setBrandFilter] = useState([]);
  const [collectionFilter, setCollectionFilter] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 20000]);

  const [sortBy, setSortBy] = useState("");

  const toggleFilter = (filterState, setFilterState, value) => {
    if (filterState.includes(value)) {
      setFilterState(filterState.filter((f) => f !== value));
    } else {
      setFilterState([...filterState, value]);
    }
  };

  let filteredProducts = products.filter((product) => {
    const inAvailability = availabilityFilter.length === 0 || availabilityFilter.includes(product.availability);
    const inBrand = brandFilter.length === 0 || brandFilter.includes(product.brand);
    const inCollection = collectionFilter.length === 0 || collectionFilter.includes(product.collection);
    const inPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return inAvailability && inBrand && inCollection && inPrice;
  });


  if (sortBy === "priceLowHigh") filteredProducts.sort((a, b) => a.price - b.price);
  else if (sortBy === "priceHighLow") filteredProducts.sort((a, b) => b.price - a.price);
  else if (sortBy === "ratingHighLow") filteredProducts.sort((a, b) => b.rating - a.rating);
  else if (sortBy === "reviewsHighLow") filteredProducts.sort((a, b) => b.reviews - a.reviews);

  return (
    <section className="py-10">
      <div className="max-w-6xl mx-auto px-6 flex gap-6">
        <div className="w-1/3 h-[700px] bg-white shadow-md rounded-lg p-6">
          <div className="mb-6">
            <h4 className="font-semibold text-lg mb-2">Availability</h4>
            {["In Stock", "Out Of Stock"].map((status) => (
              <label key={status} className="flex items-center gap-2 mb-2">
                <input type="checkbox" checked={availabilityFilter.includes(status)} onChange={() => toggleFilter(availabilityFilter, setAvailabilityFilter, status)} className="appearance-none w-4 h-4 border border-gray-300 rounded-sm checked:bg-rose-600 checked:border-rose-600 transition-all" />
                <p>{status}</p>
              </label>
            ))}
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-lg mb-2">Brand</h4>
            {["Zara", "Gucci", "Apple", "MakeUp", "Phone", "T-Shirt"].map((brand) => (
              <label key={brand} className="flex items-center gap-2 mb-2">
                <input type="checkbox" checked={brandFilter.includes(brand)} onChange={() => toggleFilter(brandFilter, setBrandFilter, brand)} className="appearance-none w-4 h-4 border border-gray-300 rounded-sm checked:bg-rose-600 checked:border-rose-600 transition-all"/>
                <p>{brand}</p>
              </label>
            ))}
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-lg mb-2">Price</h4>
            <div className="flex items-center gap-2">
              <input type="number" value={priceRange[0]} onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])} className="border rounded-lg px-2 py-1 w-20" />
              <span>-</span>
              <input type="number" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], +e.target.value])} className="border rounded-lg px-2 py-1 w-20" />
            </div>
            <input type="range" min="0" max="20000" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], +e.target.value])} className="w-full mt-3 accent-rose-500" />
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-2">Collection</h4>
            {["Summer", "Winter", "Autumn", "Spring"].map((season) => (
              <label key={season} className="flex items-center gap-2 mb-2">
                <input type="checkbox" checked={collectionFilter.includes(season)} onChange={() => toggleFilter(collectionFilter, setCollectionFilter, season)} className="appearance-none w-4 h-4 border border-gray-300 rounded-sm checked:bg-rose-600 checked:border-rose-600 transition-all" />
                <p>{season}</p>
              </label>
            ))}
          </div>
        </div>

        <div className="w-2/3">
          <div className="flex justify-between items-center mb-6">
            <h5 className="text-lg font-semibold">{filteredProducts.length} Products</h5>
            <div className="flex items-center gap-2">
              <p>Sort By:</p>
              <select className="border rounded-lg px-3 py-2" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="">Default</option>
                <option value="priceLowHigh">Price: Low to High</option>
                <option value="priceHighLow">Price: High to Low</option>
                <option value="ratingHighLow">Rating: High to Low</option>
                <option value="reviewsHighLow">Reviews: High to Low</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {filteredProducts.slice(0, 12).map((product) => (
              <div key={product.id} className="relative bg-white shadow-md rounded-lg p-4 group overflow-hidden">
                <div className="absolute top-3 right-3 bg-rose-500 text-white text-sm px-2 py-1 rounded-md">
                 -{product.offer}%
                </div>
                <div className="absolute top-3 left-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
                  <button className="p-2 bg-white rounded-full shadow hover:text-rose-500 cursor-pointer "><FaHeart /></button>
                  <button className="p-2 bg-white rounded-full shadow hover:text-rose-500 cursor-pointer" onClick={() => setZoomImg(product.img)}><MdOutlineZoomOutMap /></button>
                </div>
                <img src={product.img} alt={product.name} className="w-full h-40 object-contain mb-4" />
                <a href={`/product/${product.id}`} className="text-lg font-medium text-gray-800 hover:text-gray-600 hover:scale-110 cursor-pointer transition">
                   {product.name}
                </a>

                <div className="flex items-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (<FaStar key={i} className={i < product.rating ? "text-yellow-500" : "text-gray-300"} />))}
                  <p className="text-gray-500 text-sm ml-2">({product.reviews} reviews)</p>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <h5 className="text-lg font-bold text-rose-600">${product.price}</h5>
                  <h6 className="line-through text-gray-400">${product.oldPrice}</h6>
                </div>
                <button className="mt-5 w-full">
                  <a href="#" className="bg-gradient-to-b from-rose-400 to-rose-500 px-4 py-2.5 text-lg rounded-lg text-white transition-all duration-300 hover:scale-105 hover:to-rose-600 block text-center">Add to Cart</a>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

 
      {zoomImg && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="relative bg-white p-4 rounded-xl shadow-lg max-w-3xl">
            <button className="absolute top-3 left-3 text-2xl text-gray-700 hover:text-rose-500" onClick={() => setZoomImg(null)}><IoMdClose /></button>
            <img src={zoomImg} alt="Zoomed Product" className="w-[600px] max-h-[80vh] object-contain rounded-lg" />
          </div>
        </div>
      )}
    </section>
  );
};

export default OurAllProducts;
