import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Pages/Context/CartContext";

const Cart = () => {
  const navigate = useNavigate();
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();

  const [popupItem, setPopupItem] = useState(null);
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const confirmRemove = (id) => setPopupItem(id);
  const removeItem = () => {
    removeFromCart(popupItem);
    setPopupItem(null);
  };
  const cancelRemove = () => setPopupItem(null);

  return (
    <div className="pt-28 sm:pt-36 md:pt-40 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-gray-800 text-center sm:text-left"
      >
        Your Cart
      </motion.h1>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-center sm:text-left">
          Your cart is empty.
        </p>
      ) : (
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {cart.map((item) => (
            <motion.div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-xl p-4 hover:shadow transition"
              whileHover={{ scale: 1.01 }}
            >
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div>
                  <h2 className="font-semibold text-gray-800 text-base sm:text-lg">
                    {item.name}
                  </h2>
                  <p className="text-gray-500 text-sm sm:text-base">
                    ${item.price}
                  </p>
                </div>
              </div>

              {/* Quantity & Price Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-4">
                {/* Quantity Control */}
                <div className="flex items-center gap-2 justify-center">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="p-2 bg-gray-100 rounded hover:bg-gray-200 transition"
                  >
                    <FaMinus />
                  </button>
                  <span className="w-6 text-center text-gray-700">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => increaseQty(item.id)}
                    className="p-2 bg-gray-100 rounded hover:bg-gray-200 transition"
                  >
                    <FaPlus />
                  </button>
                </div>

                {/* Price */}
                <p className="font-semibold text-gray-800 text-base sm:text-lg text-center sm:text-left">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                {/* Delete Button */}
                <button
                  onClick={() => confirmRemove(item.id)}
                  className="text-red-500 hover:text-red-700 transition text-center sm:text-left"
                >
                  <FaTrash />
                </button>
              </div>
            </motion.div>
          ))}

          {/* Checkout Button */}
          <motion.div
            className="flex justify-center sm:justify-end mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <button
              onClick={() => navigate("/payment")}
              className="bg-rose-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-rose-700 transition w-full sm:w-auto"
            >
              Checkout (${totalPrice.toFixed(2)})
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Popup Confirmation */}
      <AnimatePresence>
        {popupItem && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-zinc-800 rounded-2xl p-6 sm:p-8 w-full max-w-sm text-center"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <h2 className="text-lg sm:text-xl font-bold mb-4 text-white">
                Confirm Deletion
              </h2>
              <p className="text-white mb-6 text-sm sm:text-base">
                Are you sure you want to remove this item from your cart?
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={removeItem}
                  className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition w-full sm:w-auto"
                >
                  Yes
                </button>
                <button
                  onClick={cancelRemove}
                  className="bg-gray-300 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-400 transition w-full sm:w-auto"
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

export default Cart;
