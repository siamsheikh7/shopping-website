import React, { useState, useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoSearch, IoClose } from "react-icons/io5";
import o_img from "../../assets/O-img.png";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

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
  const [loginOpen, setLoginOpen] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [profilePreview, setProfilePreview] = useState(null);

  const location = useLocation();
  const [bgColor, setBgColor] = useState("bg-rose-500");
  const navigate = useNavigate();

  const goToCart = () => {
  navigate("/cart");
  };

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

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full text-white shadow-md z-50 ${bgColor} transition-colors duration-500`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-[14vh] flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center text-3xl font-semibold">
          Sh
          <span className="mx-1">
            <img className="w-7 h-7" src={o_img} alt="logo" />
          </span>
          pping
        </a>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-x-10">
          <li><Link to="/" className="font-semibold hover:text-zinc-200">Home</Link></li>
          <li><Link to="/products" className="font-semibold hover:text-zinc-200">Products</Link></li>
          <li><Link to="/about" className="font-semibold hover:text-zinc-200">About</Link></li>
          <li><Link to="/contact" className="font-semibold hover:text-zinc-200">Contact</Link></li>
        </ul>

        {/* Icons */}
        <div className="hidden md:flex items-center gap-4 text-xl relative">
          <IoSearch className="cursor-pointer" onClick={() => setSearchOpen(true)} />
          <FaUser className="cursor-pointer" onClick={() => { setLoginOpen(true); setIsSignup(false); }} />
           <div className="relative cursor-pointer" onClick={goToCart}>
              <FaCartShopping className="text-2xl" />
               {cartCount > 0 && (
               <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
               {cartCount}
             </span>
              )}
             </div>
        </div>

        {/* Mobile Toggle */}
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
            <FaUser className="cursor-pointer" onClick={() => { setLoginOpen(true); setIsSignup(false); }} />
            <div className="relative cursor-pointer" onClick={goToCart}>
              <FaCartShopping className="text-2xl" />
               {cartCount > 0 && (
               <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
               {cartCount}
             </span>
              )}
             </div>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex flex-col items-center justify-start pt-32 z-[60] px-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: -40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: -40, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-2xl bg-white/20 backdrop-blur-xl rounded-3xl shadow-lg p-6 relative"
            >
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                className="absolute -top-12 right-0 text-white text-3xl cursor-pointer"
              >
                <IoClose />
              </button>

              {/* Search Input */}
              <motion.input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full px-6 py-4 text-xl text-black rounded-2xl bg-white shadow focus:outline-none focus:ring-2 focus:ring-rose-500"
              />

              {/* Results */}
              <motion.div
                className="mt-6 bg-white rounded-2xl overflow-hidden shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {searchQuery ? (
                  filteredProducts.length > 0 ? (
                    filteredProducts.map((product, idx) => (
                      <motion.div
                        key={idx}
                        className="px-6 py-3 border-b border-gray-200 cursor-pointer hover:bg-rose-100 hover:scale-[1.02] transition-transform"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        {product}
                      </motion.div>
                    ))
                  ) : (
                    <div className="px-6 py-3 text-gray-800">No products found.</div>
                  )
                ) : (
                  <div className="px-6 py-3 text-gray-800">
                    Start typing to search...
                  </div>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 👤 Login / Signup Modal */}
      <AnimatePresence>
        {loginOpen && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl relative flex flex-col p-8"
              style={{ width: "500px", minHeight: "600px" }}
              initial={{ y: -80, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -80, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <button className="absolute cursor-pointer top-4 right-4 text-2xl text-gray-600" onClick={() => setLoginOpen(false)}>
                <IoClose />
              </button>

              {/* Toggle Tabs */}
              <div className="flex justify-center mb-8 border-b border-gray-200">
                <button
                  onClick={() => setIsSignup(false)}
                  className={`w-1/2 py-3  cursor-pointer font-semibold transition ${!isSignup ? "text-rose-600 border-b-4 border-rose-600" : "text-gray-500"}`}
                >
                  Login
                </button>
                <button
                  onClick={() => setIsSignup(true)}
                  className={`w-1/2 py-3 cursor-pointer font-semibold transition ${isSignup ? "text-rose-600 border-b-4 border-rose-600" : "text-gray-500"}`}
                >
                  Sign Up
                </button>
              </div>

              {/* Forms */}
              {!isSignup ? (
                <motion.form
                  key="login"
                  className="flex flex-col gap-6 mt-4"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                >
                  <div className="relative">
                    <input type="email" required className="peer w-full border-b-2 border-gray-300 bg-transparent text-gray-900 focus:border-rose-500 focus:outline-none py-3" />
                    <label className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400">
                      Email
                    </label>
                  </div>
                  <div className="relative">
                    <input type="password" required className="peer w-full border-b-2 border-gray-300 bg-transparent text-gray-900 focus:border-rose-500 focus:outline-none py-3" />
                    <label className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400">
                      Password
                    </label>
                  </div>
                  <button type="submit" className="bg-rose-600 cursor-pointer text-white py-3 rounded-lg font-semibold hover:bg-rose-700 transition">
                    Login
                  </button>
                </motion.form>
              ) : (
                <motion.form
                  key="signup"
                  className="flex flex-col gap-6 mt-4"
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 40 }}
                >
                  <div className="flex gap-4">
                    <div className="relative w-1/2">
                      <input type="text" required className="peer w-full border-b-2 border-gray-300 bg-transparent text-gray-900 focus:border-rose-500 focus:outline-none py-3" />
                      <label className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400">First Name</label>
                    </div>
                    <div className="relative w-1/2">
                      <input type="text" required className="peer w-full border-b-2 border-gray-300 bg-transparent text-gray-900 focus:border-rose-500 focus:outline-none py-3" />
                      <label className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400">Last Name</label>
                    </div>
                  </div>
                  <div className="relative">
                    <input type="email" required className="peer w-full border-b-2 border-gray-300 bg-transparent text-gray-900 focus:border-rose-500 focus:outline-none py-3" />
                    <label className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400">Email</label>
                  </div>
                  <div className="relative">
                    <input type="password" required className="peer w-full border-b-2 border-gray-300 bg-transparent text-gray-900 focus:border-rose-500 focus:outline-none py-3" />
                    <label className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400">Password</label>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    {profilePreview ? (
                      <img src={profilePreview} alt="preview" className="w-24 h-24 rounded-full mb-3 object-cover border-2 border-rose-500" />
                    ) : (
                      <div className="w-18 h-18 rounded-full cursor-pointer border-2 border-dashed border-gray-400 flex items-center justify-center text-gray-400 mb-3">
                        Upload
                      </div>
                    )}
                    <input type="file" onChange={handleImageUpload} className="w-full text-sm cursor-pointer text-gray-600" />
                  </div>
                  <button type="submit" className="bg-rose-600 cursor-pointer text-white py-3 rounded-lg font-semibold hover:bg-rose-700 transition">
                    Sign Up
                  </button>
                </motion.form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
