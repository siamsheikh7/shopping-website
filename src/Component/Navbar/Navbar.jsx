import React, { useState, useEffect, useMemo } from "react";
import { FaUser } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoSearch, IoClose } from "react-icons/io5";
import o_img from "../../assets/O-img.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../Pages/Context/CartContext";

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
  const { cart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [profilePreview, setProfilePreview] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();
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

  const goToCart = () => navigate("/cart");

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return [];
    return productsList.filter((p) =>
      p.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setProfilePreview(URL.createObjectURL(file));
  };

  // Scroll to top on navigation
  const handleNavClick = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false); // close mobile menu
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full text-white shadow-md z-50 ${bgColor} transition-colors duration-500`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-[14vh] flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => handleNavClick("/")}
          className="flex items-center text-3xl font-semibold cursor-pointer"
        >
          Sh
          <span className="mx-1">
            <img className="w-7 h-7" src={o_img} alt="logo" loading="lazy" />
          </span>
          pping
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-x-10">
          {["/", "/products", "/about", "/contact"].map((path, idx) => (
            <li key={idx}>
              <button
                className="font-semibold hover:text-zinc-200"
                onClick={() => handleNavClick(path)}
              >
                {["Home", "Products", "About", "Contact"][idx]}
              </button>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div className="hidden md:flex items-center gap-4 text-xl relative">
          <IoSearch
            className="cursor-pointer"
            onClick={() => setSearchOpen(true)}
          />
          <FaUser
            className="cursor-pointer"
            onClick={() => {
              setLoginOpen(true);
              setIsSignup(false);
            }}
          />
          <div className="relative cursor-pointer" onClick={goToCart}>
            <FaCartShopping className="text-2xl" />
            {cart.length > 0 && (
              <span className="absolute -top-3 -right-3 bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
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
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden w-full px-6 py-4 flex flex-col gap-4 shadow-lg overflow-hidden"
          >
            {["Home", "Products", "About", "Contact"].map((name, idx) => (
              <button
                key={idx}
                className="font-semibold text-white hover:text-zinc-200 text-left"
                onClick={() =>
                  handleNavClick(["/", "/products", "/about", "/contact"][idx])
                }
              >
                {name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex flex-col items-center justify-start pt-32 z-[60] px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-2xl bg-white/20 backdrop-blur-xl rounded-3xl shadow-lg p-6 relative"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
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

              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full px-6 py-4 text-xl text-black rounded-2xl bg-white shadow focus:outline-none focus:ring-2 focus:ring-rose-500"
              />

              <div className="mt-6 bg-white rounded-2xl overflow-hidden shadow-xl">
                {searchQuery ? (
                  filteredProducts.length > 0 ? (
                    filteredProducts.map((p, idx) => (
                      <div
                        key={idx}
                        className="px-6 py-3 border-b border-gray-200 cursor-pointer hover:bg-rose-100 hover:scale-[1.02] transition-transform"
                      >
                        {p}
                      </div>
                    ))
                  ) : (
                    <div className="px-6 py-3 text-gray-800">No products found.</div>
                  )
                ) : (
                  <div className="px-6 py-3 text-gray-800">
                    Start typing to search...
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
