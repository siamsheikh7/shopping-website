import React from 'react';
import { motion } from 'framer-motion';

const AboutPageNewsLetter = () => {
  return (
    <section className="relative py-20 bg-gradient-to-r from-rose-50 to-white overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-rose-200 rounded-full opacity-30 animate-pulse will-change-transform" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-rose-300 rounded-full opacity-20 animate-pulse will-change-transform" />

      <div className="max-w-3xl mx-auto relative z-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }} // faster animation
          className="bg-white shadow-lg rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Text */}
          <div className="text-center md:text-left flex-1">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-2xl md:text-3xl font-bold text-rose-600 mb-2"
            >
              Join Our Exclusive Newsletter
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-gray-600 mt-6"
            >
              Get weekly updates on new products, special offers, and expert tips. Never miss out!
            </motion.p>
          </div>

          {/* Input & Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex flex-col sm:flex-row w-full md:w-auto gap-3"
          >
            <motion.input
              whileFocus={{ scale: 1.03, borderColor: '#F43F5E', boxShadow: '0 0 8px rgba(244, 63, 94, 0.2)' }}
              type="email"
              placeholder="Your email address"
              className="px-4 py-3 border border-gray-300 focus:outline-none flex-1 transition"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-rose-600 text-white cursor-pointer hover:bg-rose-700 transition font-semibold"
            >
              Subscribe
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Optional note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-4 text-center text-gray-400 text-sm"
        >
          We respect your privacy. Unsubscribe at any time.
        </motion.p>
      </div>
    </section>
  );
};

export default AboutPageNewsLetter;
