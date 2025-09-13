import React from "react";
import o_img from "../../assets/O-img.png";
import { FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaRegStar } from "react-icons/fa";
import payment_1 from "../../assets/paypal_1.png";
import payment_2 from "../../assets/master.png";
import payment_3 from "../../assets/payoneer.png";
import payment_4 from "../../assets/card.png";
import payment_5 from "../../assets/bkash.png";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          
          {/* Logo & Contact */}
          <div className="text-center sm:text-left">
            <a href="#" className="flex items-center justify-center sm:justify-start text-3xl font-bold text-white">
              Sh
              <span className="mx-1">
                <img className="w-7 h-7" src={o_img} alt="logo" />
              </span>
              pping
            </a>
            <p className="mt-4 text-sm">Have Questions? Call us 9 AM - 10 PM</p>
            <h6 className="text-lg font-semibold mt-1">01305207045</h6>

            {/* Social Icons */}
            <div className="mt-4">
              <h6 className="font-semibold mb-2">Follow Us</h6>
              <div className="flex justify-center sm:justify-start gap-3 text-xl">
                <a href="#" className="hover:text-white transition-colors"><FaFacebook /></a>
                <a href="#" className="hover:text-white transition-colors"><FaTwitter /></a>
                <a href="#" className="hover:text-white transition-colors"><AiFillInstagram /></a>
                <a href="#" className="hover:text-white transition-colors"><FaYoutube /></a>
              </div>
            </div>

            {/* Reviews */}
            <div className="mt-4 text-sm">
              <p>
                See our reviews on{" "}
                <span className="inline-flex items-center text-yellow-400">
                  <FaRegStar className="ml-1" /> errorIT
                </span>
              </p>
            </div>
          </div>

          {/* Company */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              {["About Us", "Career", "Contact Us", "Privacy Policy", "Othoba Certified", "Terms & Conditions", "Next/Same Day Delivery TC"].map((item, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-white hover:scale-105 transform transition duration-200 inline-block">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* My Account */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4">My Account</h3>
            <ul className="space-y-2 text-sm">
              {["Sign In", "Orders", "Addresses", "My Wishlist", "Order History", "Track My Order"].map((item, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-white hover:scale-105 transform transition duration-200 inline-block">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              {["Payment Methods", "Support Center", "How To Shop On Shopping", "Featured Recommendation", "Cancellation, Return & Refund"].map((item, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-white hover:scale-105 transform transition duration-200 inline-block">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-center md:justify-between gap-4 md:gap-0">
          <p className="text-sm text-center md:text-left">
            2025 &copy; All Rights Reserved <span className="font-semibold">errorIT</span>
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span className="text-sm text-center sm:text-left">We’re using safe payment for</span>
            <div className="flex gap-3 flex-wrap justify-center sm:justify-start">
              <img src={payment_1} alt="PayPal" className="h-6" />
              <img src={payment_2} alt="MasterCard" className="h-6" />
              <img src={payment_4} alt="Card" className="h-6" />
              <img src={payment_5} alt="Bkash" className="h-6" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
