import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCcMastercard, FaCcVisa, FaCcPaypal, FaCcAmex } from "react-icons/fa";

const Payment = () => {
  const [selectedPayment, setSelectedPayment] = useState("mastercard");
  const [showPopup, setShowPopup] = useState(false);

  const cartItems = [
    { id: 1, name: "Luxury Chair", price: 249, quantity: 1 },
    { id: 2, name: "Leather Sofa", price: 499, quantity: 2 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const paymentMethods = [
    { id: "mastercard", icon: <FaCcMastercard className="text-3xl text-red-600" />, label: "Mastercard" },
    { id: "visa", icon: <FaCcVisa className="text-3xl text-blue-600" />, label: "Visa" },
    { id: "paypal", icon: <FaCcPaypal className="text-3xl text-blue-500" />, label: "PayPal" },
    { id: "amex", icon: <FaCcAmex className="text-3xl text-blue-700" />, label: "Amex" },
  ];

  const handlePayClick = (e) => {
    e.preventDefault();
    setShowPopup(true); // Show confirmation popup
  };

  const confirmPayment = () => {
    setShowPopup(false);
    alert("Payment confirmed!"); // Replace with actual payment logic
  };

  const cancelPayment = () => setShowPopup(false);

  return (
    <div className="pt-40 max-w-5xl mx-auto px-6">
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-3xl font-bold mb-10 text-gray-800 text-center"
      >
        Place Payment
      </motion.h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 bg-white h-[300px] rounded-2xl shadow-lg p-6"
        >
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Order Summary</h2>
          <div className="flex flex-col gap-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-gray-700">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 mt-4 pt-3 flex justify-between font-semibold text-gray-800">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600 mt-1">
            <span>Tax (10%):</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between font-bold text-gray-900 text-lg">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </motion.div>

        {/* Payment Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6"
        >
          <h2 className="text-xl font-semibold text-gray-700">Select Payment Method</h2>
          <div className="flex gap-4 flex-wrap">
            {paymentMethods.map((method) => (
              <motion.div
                key={method.id}
                onClick={() => setSelectedPayment(method.id)}
                whileHover={{ scale: 1.05 }}
                className={`flex items-center gap-3 p-4 cursor-pointer rounded-xl border transition-all duration-300 ${
                  selectedPayment === method.id
                    ? "border-rose-500 bg-rose-50 shadow-md"
                    : "border-gray-300 hover:border-rose-300 hover:shadow-sm"
                }`}
              >
                {method.icon}
                <span className="font-medium text-gray-800">{method.label}</span>
              </motion.div>
            ))}
          </div>

          <h2 className="text-xl font-semibold text-gray-700 mt-4">Card Details</h2>
          <form className="flex flex-col gap-4">
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              placeholder="Cardholder Name"
              className="border border-gray-300 rounded-lg px-5 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 transition duration-300"
            />
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              placeholder="Card Number"
              className="border border-gray-300 rounded-lg px-5 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 transition duration-300"
            />
            <div className="flex gap-4">
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                placeholder="MM/YY"
                className="flex-1 border border-gray-300 rounded-lg px-5 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 transition duration-300"
              />
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                placeholder="CVV"
                className="flex-1 border border-gray-300 rounded-lg px-5 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 transition duration-300"
              />
            </div>
            <motion.button
              onClick={handlePayClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="bg-rose-600 text-white cursor-pointer py-3 rounded-xl font-semibold hover:bg-rose-700 transition duration-300 mt-4"
            >
              Pay ${total.toFixed(2)}
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Confirmation Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-zinc-800 rounded-2xl p-8 w-96 text-center"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <h2 className="text-xl font-bold mb-4 text-white">Confirm Payment</h2>
              <p className="text-white mb-4">
                You are about to pay <span className="font-semibold">${total.toFixed(2)}</span> using <span className="font-semibold">{selectedPayment}</span>.
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={confirmPayment}
                  className="bg-rose-600 text-white cursor-pointer px-6 py-2 rounded-lg hover:bg-rose-700 transition"
                >
                  Confirm
                </button>
                <button
                  onClick={cancelPayment}
                  className="bg-gray-300 text-gray-800 cursor-pointer px-6 py-2 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Payment;
