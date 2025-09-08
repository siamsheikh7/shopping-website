import React from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const ContactPageHero = () => {
  const location = useLocation();

  // Determine previous page for breadcrumb
  const getPreviousPage = () => {
    
    const state = location.state; // if navigation passes state
    if (state && state.from) {
      return state.from; // e.g., "Products" or "Home"
    }
    return "Home"; // default
  };

  const previousPage = getPreviousPage();

  return (
    <section className="w-full h-[500px] bg-gradient-to-r from-rose-200 to-rose-50 relative flex items-center">
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
        {/* Breadcrumb */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm text-white/80 mb-4 tracking-wider"
        >
          {previousPage} / Contact
        </motion.p>

        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-white mb-6"
        >
          Get in Touch with Us
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto"
        >
          We would love to hear from you! Whether you have questions, feedback, or want to collaborate, our team is ready to respond promptly.
        </motion.p>
      </div>

      {/* Decorative shapes */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute top-0 left-0 w-72 h-72 bg-white/20 rounded-full blur-3xl"
      ></motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl"
      ></motion.div>
    </section>
  );
};

export default ContactPageHero;
