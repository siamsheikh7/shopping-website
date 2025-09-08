import React from "react";
import { motion } from "framer-motion";
import { FaTruckFast } from "react-icons/fa6";
import { MdAssignmentReturn, MdOutlinePayment } from "react-icons/md";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { FaHeadset, FaGift } from "react-icons/fa";
import { MdSecurity } from "react-icons/md";

const features = [
  {
    id: 1,
    title: "Fast Delivery",
    icon: <FaTruckFast className="h-10 w-10" />,
    color: "from-rose-500 to-rose-600",
  },
  {
    id: 2,
    title: "Return Products",
    icon: <MdAssignmentReturn className="h-10 w-10" />,
    color: "from-indigo-500 to-indigo-600",
  },
  {
    id: 3,
    title: "Trusted",
    icon: <VscWorkspaceTrusted className="h-10 w-10" />,
    color: "from-emerald-500 to-emerald-600",
  },
  {
    id: 4,
    title: "Online Payment",
    icon: <MdOutlinePayment className="h-10 w-10" />,
    color: "from-amber-500 to-amber-600",
  },
  {
    id: 5,
    title: "24/7 Support",
    icon: <FaHeadset className="h-10 w-10" />,
    color: "from-purple-500 to-purple-600",
  },
  {
    id: 6,
    title: "Exclusive Gifts",
    icon: <FaGift className="h-10 w-10" />,
    color: "from-pink-500 to-pink-600",
  },
  {
    id: 7,
    title: "Secure Shopping",
    icon: <MdSecurity className="h-10 w-10" />,
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 8,
    title: "Best Quality",
    icon: <VscWorkspaceTrusted className="h-10 w-10" />,
    color: "from-green-500 to-green-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Offers() {
  return (
    <section className="relative bg-gradient-to-b from-rose-50 to-white py-20">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[-50px] left-[-50px] h-72 w-72 rounded-full bg-rose-200 opacity-40 blur-3xl" />
        <div className="absolute bottom-[-60px] right-[-60px] h-80 w-80 rounded-full bg-rose-300 opacity-40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05, rotate: [0, 1, -1, 0] }}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-lg transition-transform duration-300"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 transition-opacity duration-300 group-hover:opacity-10`}
              />

              <div className="relative z-10 flex flex-col items-center text-center">
                <div
                  className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${feature.color} text-white shadow-md`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}