import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; 
import cart_img_1 from '../assets/product-15.png';
import cart_img_2 from '../assets/product-16.png';


const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Luxury Chair", price: 249, mainImg: cart_img_1, quantity: 1 },
    { id: 2, name: "Leather Sofa", price: 499, mainImg: cart_img_2, quantity: 2 },
  ]);

  const [popupItem, setPopupItem] = useState(null); // Track which item to delete

  const increaseQty = (id) => {
    setCartItems(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const decreaseQty = (id) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
      )
    );
  };

  const confirmRemove = (id) => {
    setPopupItem(id); // Show popup
  };

  const removeItem = () => {
    setCartItems(prev => prev.filter(item => item.id !== popupItem));
    setPopupItem(null); // Close popup
  };

  const cancelRemove = () => setPopupItem(null); // Cancel popup

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="pt-40 max-w-5xl mx-auto px-6">
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-3xl font-bold mb-8 text-gray-800"
      >
         Your Cart
      </motion.h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <motion.div className="flex flex-col gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {cartItems.map((item) => (
            <motion.div
              key={item.id}
              className="flex items-center justify-between bg-white rounded-xl p-4 hover:shadow transition"
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-center gap-4">
                <img src={item.mainImg} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                <div>
                  <h2 className="font-semibold text-gray-800">{item.name}</h2>
                  <p className="text-gray-500">${item.price}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => decreaseQty(item.id)} className="p-2 bg-gray-100 rounded cursor-pointer hover:bg-gray-200 transition">
                  <FaMinus />
                </button>
                <span className="w-6 text-center text-gray-700">{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)} className="p-2 bg-gray-100 cursor-pointer rounded hover:bg-gray-200 transition">
                  <FaPlus />
                </button>
              </div>

              <p className="font-semibold text-gray-800">${item.price * item.quantity}</p>

              <button
                onClick={() => confirmRemove(item.id)}
                className="text-red-500 hover:text-red-700 transition cursor-pointer"
              >
                <FaTrash />
              </button>
            </motion.div>
          ))}

          <motion.div className="flex justify-end mt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <button
              onClick={() => navigate("/payment")}
              className="bg-rose-600 text-white px-6 py-3 cursor-pointer rounded-lg font-semibold hover:bg-rose-700 transition"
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
            className="fixed inset-0  bg-opacity-50 flex items-center justify-center z-50"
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
              <h2 className="text-xl font-bold mb-4 text-white">Confirm Deletion</h2>
              <p className="text-white mb-6">Are you sure you want to remove this item from your cart?</p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={removeItem}
                  className="bg-red-500 text-white cursor-pointer px-6 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Yes
                </button>
                <button
                  onClick={cancelRemove}
                  className="bg-gray-300 text-gray-800 px-6 py-2 cursor-pointer rounded-lg hover:bg-gray-400 transition"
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
