import React from "react";
import { motion } from "framer-motion";
import { FaShoppingCart, FaTruck, FaBoxOpen, FaStar } from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "Place Your Order",
    description: "Select products you love and complete a secure checkout.",
    icon: <FaShoppingCart className="h-6 w-6" />,
    color: "bg-rose-500",
  },
  {
    id: 2,
    title: "Fast Delivery",
    description: "Your order is shipped quickly via trusted couriers.",
    icon: <FaTruck className="h-6 w-6" />,
    color: "bg-indigo-500",
  },
  {
    id: 3,
    title: "Receive Products",
    description: "Unbox your items, carefully packaged and delivered on time.",
    icon: <FaBoxOpen className="h-6 w-6" />,
    color: "bg-emerald-500",
  },
  {
    id: 4,
    title: "Leave a Rating",
    description: "Share your feedback and help us improve continuously.",
    icon: <FaStar className="h-6 w-6" />,
    color: "bg-amber-500",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.25 },
  },
};

const item = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function AboutPageCompany() {
  return (
    <section className="relative bg-rose-50 py-20">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-3xl font-bold text-gray-900 text-center sm:text-4xl">
          Our Journey Together
        </h2>
        <p className="mt-3 text-center text-gray-600">
          Follow the simple steps that take you from shopping to satisfaction.
        </p>

        {/* Lazy-render motion container for better performance */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 relative"
        >
          {/* Vertical line connector */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-300 to-rose-500"></div>

          <div className="space-y-12">
            {steps.map((step) => (
              <motion.div
                key={step.id}
                variants={item}
                className="relative flex items-start gap-6"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${step.color} text-white shadow-md relative z-10`}
                >
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 max-w-md">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
