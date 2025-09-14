import React, { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Component/Navbar/Navbar";
import Footer from "./Component/Footer/Footer";
import { CartProvider } from "./Pages/Context/CartContext";
import { Toaster } from "react-hot-toast";

const Home = lazy(() => import("./Pages/Home"));
const Products = lazy(() => import("./Pages/Products"));
const About = lazy(() => import("./Pages/About"));
const Contact = lazy(() => import("./Pages/Contact"));
const LogIn = lazy(() => import("./Component/LogInSignIn/LogIn"));
const SignIn = lazy(() => import("./Component/LogInSignIn/SignIn"));
const Cart = lazy(() => import("./Pages/Cart"));
const Payment = lazy(() => import("./Pages/Payment"));
const SingleProductView = lazy(() => import("./Pages/SingleProductView"));

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            className: "",
            style: {
              background: "#f43f5e",
              color: "#fff",
              padding: "12px 20px",
              borderRadius: "12px",
              fontWeight: "500",
              boxShadow: "0px 5px 15px rgba(0,0,0,0.2)",
            },
            iconTheme: {
              primary: "#fff",
              secondary: "#f43f5e",
            },
            duration: 3000,
          }}
        />

        <Navbar />

        
        <Suspense fallback={<div className="text-center p-6">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<SingleProductView />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/payment" element={<Payment />} />
          </Routes>
        </Suspense>

        <Footer />
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;
