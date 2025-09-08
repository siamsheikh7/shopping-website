import React from "react";
import { motion } from "framer-motion";

const ContactPageLocation = () => {
  return (
    <section className="py-24 bg-rose-50">
      <div className="max-w-6xl mx-auto px-6 md:flex md:gap-12 items-start">
        {/* Left side: Form */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="bg-white p-10 rounded-3xl shadow-xl flex-1"
        >
          <h2 className="text-3xl font-bold text-rose-600 mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-rose-600 text-white py-3 rounded-xl hover:bg-rose-700 transition font-semibold"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        {/* Right side: Live Location */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex-1 mt-8 md:mt-0 rounded-3xl shadow-xl overflow-hidden"
          style={{ minHeight: "100%" }}
        >
          <iframe
            title="Company Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902828002712!2d90.39062211543107!3d23.750903394566637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755bf418b17b85d%3A0x13d8e0a1f89639dc!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1694175200000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            className="w-full h-full min-h-2/3"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactPageLocation;
