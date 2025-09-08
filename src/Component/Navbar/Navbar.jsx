import React, { useState, useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoSearch, IoClose } from "react-icons/io5";
import o_img from "../../assets/O-img.png";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const productsList = [
  "Luxury Chair",
  "Office Table",
  "Memory Foam Mattress",
  "Leather Sofa",
  "Wooden Desk",
  "LED Lamp",
  "Gaming Chair",
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0); // Cart count state
  const location = useLocation();

  // Dynamic navbar color based on route
  const [bgColor, setBgColor] = useState("bg-rose-500");

  useEffect(() => {
    switch (location.pathname) {
      case "/":
        setBgColor("bg-rose-500");
        break;
      case "/products":
        setBgColor("bg-rose-700");
        break;
      case "/about":
        setBgColor("bg-rose-600");
        break;
      case "/contact":
        setBgColor("bg-rose-800");
        break;
      default:
        setBgColor("bg-rose-500");
    }
  }, [location.pathname]);

  const filteredProducts = productsList.filter((product) =>
    product.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Example function to add product to cart
  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full text-white shadow-md z-50 ${bgColor} transition-colors duration-500`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-[14vh] flex items-center justify-between">
        <a href="#" className="flex items-center text-3xl font-semibold">
          Sh
          <span className="mx-1">
            <img className="w-7 h-7" src={o_img} alt="logo" />
          </span>
          pping
        </a>

        <ul className="hidden md:flex items-center gap-x-10">
          <li><Link to="/" className="font-semibold hover:text-zinc-200">Home</Link></li>
          <li><Link to="/products" className="font-semibold hover:text-zinc-200">Products</Link></li>
          <li><Link to="/about" className="font-semibold hover:text-zinc-200">About</Link></li>
          <li><Link to="/contact" className="font-semibold hover:text-zinc-200">Contact</Link></li>
        </ul>

        {/* Icons */}
        <div className="hidden md:flex items-center gap-4 text-xl relative">
          <IoSearch className="cursor-pointer" onClick={() => setSearchOpen(true)} />

          <Link to="/login">
            <FaUser className="cursor-pointer" />
          </Link>

          {/* Cart Icon with count */}
          <div className="relative cursor-pointer">
            <FaCartShopping className="text-2xl" onClick={addToCart} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </div>
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl">
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden w-full px-6 py-4 flex flex-col gap-4 shadow-lg">
          <Link to="/" className="font-semibold text-white hover:text-zinc-200">Home</Link>
          <Link to="/products" className="font-semibold text-white hover:text-zinc-200">Products</Link>
          <Link to="/about" className="font-semibold text-white hover:text-zinc-200">About</Link>
          <Link to="/contact" className="font-semibold text-white hover:text-zinc-200">Contact</Link>
          <div className="flex items-center gap-4 mt-2 text-xl relative">
            <IoSearch className="cursor-pointer" onClick={() => setSearchOpen(true)} />
            <Link to="/login">
              <FaUser className="cursor-pointer" />
            </Link>
            <div className="relative cursor-pointer">
              <FaCartShopping className="text-2xl" onClick={addToCart} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex flex-col items-center justify-start pt-40 z-50 px-6"
          >
            <button
              onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
              className="absolute top-8 right-8 text-white text-3xl"
            >
              <IoClose />
            </button>

            <motion.input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full max-w-xl px-6 py-4 text-2xl rounded-3xl focus:outline-none"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            />

            <motion.div
              className="w-full max-w-xl mt-6 bg-white rounded-2xl overflow-hidden shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {searchQuery ? (
                filteredProducts.length > 0 ? (
                  filteredProducts.map((product, idx) => (
                    <div
                      key={idx}
                      className="px-6 py-3 border-b border-gray-200 hover:bg-rose-100 cursor-pointer"
                    >
                      {product}
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-3 text-gray-800">No products found.</div>
                )
              ) : (
                <div className="px-6 py-3 text-gray-800">Start typing to search...</div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
