import React from "react";
import Navbar from "./Component/Navbar/Navbar";
import Home from "./Pages/Home";
import Footer from "./Component/Footer/Footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Products from "./Pages/Products";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import LogIn from "./Component/LogInSignIn/LogIn";
import SignIn from "./Component/LogInSignIn/SignIn";
import Cart from "./Pages/Cart";
import Payment from "./Pages/Payment";
import SingleProductView from "./Pages/SingleProductView";
import { CartProvider } from "./Pages/Context/CartContext";
import { Toaster } from "react-hot-toast";



const App = () => {
  return (
    <BrowserRouter>
    <CartProvider>
       <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          className: '',
          style: {
            background: '#f43f5e', // Rose-500 color
            color: '#fff',
            padding: '12px 20px',
            borderRadius: '12px',
            fontWeight: '500',
            boxShadow: '0px 5px 15px rgba(0,0,0,0.2)',
          },
          iconTheme: {
            primary: '#fff',
            secondary: '#f43f5e',
          },
          duration: 3000, // auto-close after 3s
        }}
      />
     
     
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<SingleProductView/>}/>
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sign-in" element={<SignIn/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/payment" element={<Payment/>} />
        </Routes>
        <Footer />
        </CartProvider>
    </BrowserRouter>
  );
};

export default App;
