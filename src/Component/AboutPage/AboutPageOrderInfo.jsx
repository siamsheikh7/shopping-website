import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaShoppingCart, FaTruck, FaBoxOpen, FaStar } from "react-icons/fa";

// Mock data simulating a logged-in user's order
const mockOrders = [
  {
    id: 1,
    product: "Luxury Office Chair",
    status: "onTheWay", // other statuses: 'ordered', 'delivered'
    userIp: "192.168.1.101",
    trackingSteps: [
      { title: "Order Placed", icon: <FaShoppingCart />, completed: true },
      { title: "Dispatched", icon: <FaTruck />, completed: true },
      { title: "On The Way", icon: <FaBoxOpen />, completed: true },
      { title: "Delivered", icon: <FaStar />, completed: false },
    ],
  },
  {
    id: 2,
    product: "Wireless Headphones",
    status: "ordered",
    userIp: "192.168.1.102",
    trackingSteps: [
      { title: "Order Placed", icon: <FaShoppingCart />, completed: true },
      { title: "Dispatched", icon: <FaTruck />, completed: false },
      { title: "On The Way", icon: <FaBoxOpen />, completed: false },
      { title: "Delivered", icon: <FaStar />, completed: false },
    ],
  },
];

export default function AboutPageOrderInfo({ currentUserIp }) {
  const [userOrders, setUserOrders] = useState([]);

  useEffect(() => {
    // Filter orders for the current logged-in user by IP (simulated)
    const orders = mockOrders.filter((order) => order.userIp === currentUserIp);
    setUserOrders(orders);
  }, [currentUserIp]);

  return (
    <section className="bg-gradient-to-b from-white to-rose-50 py-16">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 text-center sm:text-4xl">
          Your Order Status
        </h2>
        {userOrders.length === 0 && (
          <p className="mt-4 text-center text-gray-600">
            No orders found for your account.
          </p>
        )}

        <div className="mt-10 space-y-10">
          {userOrders.map((order) => (
            <div key={order.id} className="relative bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800">{order.product}</h3>
              <div className="mt-6 relative">
                {/* vertical timeline line */}
                <div className="absolute left-8 top-0 h-full w-1 bg-rose-200 rounded-full"></div>

                <div className="space-y-10">
                  {order.trackingSteps.map((step, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.2 }}
                      className="relative flex items-start gap-6"
                    >
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full shadow-md text-white ${
                          step.completed ? "bg-rose-500" : "bg-gray-300"
                        }`}
                      >
                        {step.icon}
                      </div>
                      <div>
                        <h4
                          className={`text-lg font-semibold ${
                            step.completed ? "text-gray-900" : "text-gray-400"
                          }`}
                        >
                          {step.title}
                        </h4>
                        {step.completed && (
                          <p className="text-sm text-gray-500">Completed</p>
                        )}
                        {!step.completed && (
                          <p className="text-sm text-gray-400">Pending</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
