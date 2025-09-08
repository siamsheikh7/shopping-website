import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

const contactInfo = [
  {
    icon: <FaMapMarkerAlt />,
    title: "Our Address",
    details: "123 Main Street, Dhaka, Bangladesh",
  },
  {
    icon: <FaEnvelope />,
    title: "Email Us",
    details: "contact@yourcompany.com",
  },
  {
    icon: <FaPhone />,
    title: "Call Us",
    details: "+880 123 456 789",
  },
];

const ContactPageAddress = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-bold text-rose-600 mb-16"
        >
          Get in Touch with Us
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.3 }}
              className="relative bg-gradient-to-r from-rose-100 to-rose-200 p-8 rounded-3xl shadow-xl flex flex-col items-center text-center hover:scale-105 transition-transform"
            >
              {/* Floating Icon Circle */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
                className="bg-white/30 rounded-full w-20 h-20 flex items-center justify-center text-rose-600 text-4xl mb-6 shadow-md"
              >
                {item.icon}
              </motion.div>

              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-700">{item.details}</p>

              {/* Decorative circles */}
              <div className="absolute -top-6 -left-6 w-10 h-10 bg-white/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-6 -right-6 w-12 h-12 bg-white/20 rounded-full blur-2xl"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactPageAddress;
