import React, { memo } from 'react';
import { FaTruckFast } from "react-icons/fa6";
import { MdAssignmentReturn, MdOutlinePayment } from "react-icons/md";
import { VscWorkspaceTrusted } from "react-icons/vsc";

const Offers = () => {
  return (
    <section className="bg-rose-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="flex flex-col items-center justify-center p-6 border rounded-lg shadow-sm bg-white transition-transform duration-300 hover:scale-105 hover:shadow-md">
            <FaTruckFast className="text-4xl text-rose-600 mb-3 transition-colors duration-300 hover:text-rose-800" />
            <h3 className="text-xl font-semibold">Fast Delivery</h3>
          </div>

          <div className="flex flex-col items-center justify-center p-6 border rounded-lg shadow-sm bg-white transition-transform duration-300 hover:scale-105 hover:shadow-md">
            <MdAssignmentReturn className="text-4xl text-rose-600 mb-3 transition-colors duration-300 hover:text-rose-800" />
            <h3 className="text-xl font-semibold">Return Products</h3>
          </div>

          <div className="flex flex-col items-center justify-center p-6 border rounded-lg shadow-sm bg-white transition-transform duration-300 hover:scale-105 hover:shadow-md">
            <VscWorkspaceTrusted className="text-4xl text-rose-600 mb-3 transition-colors duration-300 hover:text-rose-800" />
            <h3 className="text-xl font-semibold">Trusted</h3>
          </div>

          <div className="flex flex-col items-center justify-center p-6 border rounded-lg shadow-sm bg-white transition-transform duration-300 hover:scale-105 hover:shadow-md">
            <MdOutlinePayment className="text-4xl text-rose-600 mb-3 transition-colors duration-300 hover:text-rose-800" />
            <h3 className="text-xl font-semibold">Online Payment</h3>
          </div>

        </div>
      </div>
    </section>
  );
};

export default memo(Offers); // memo prevents unnecessary re-renders
