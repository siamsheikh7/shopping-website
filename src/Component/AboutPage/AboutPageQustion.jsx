import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

const faqData = [
  {
    question: "What is your return policy?",
    answer: "You can return any product within 30 days of purchase, provided it is in original condition."
  },
  {
    question: "How long does shipping take?",
    answer: "Standard shipping takes 5-7 business days. Express shipping is 2-3 business days."
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship worldwide. Costs and delivery times depend on your location."
  },
  {
    question: "How can I track my order?",
    answer: "Once your order is shipped, you will receive a tracking number by email."
  },
  {
    question: "Can I change my order after placing it?",
    answer: "Yes, orders can be modified within 24 hours of placement. Contact support quickly."
  }
];

const AboutPageQustion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-r from-rose-50 to-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-rose-600 text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqData.map((item, index) => {
            const isEven = index % 2 === 0; // alternate sides
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isEven ? 100 : -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 ${isEven ? "ml-auto" : "mr-auto"} max-w-lg`}
              >
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full flex justify-between items-center px-6 py-5 focus:outline-none group"
                >
                  <span className="text-lg font-medium text-gray-800 group-hover:text-rose-600 transition">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: activeIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-rose-600"
                  >
                    <FaChevronDown />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      className="px-6 pb-5 text-gray-600 text-base bg-rose-50"
                    >
                      {item.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutPageQustion;
