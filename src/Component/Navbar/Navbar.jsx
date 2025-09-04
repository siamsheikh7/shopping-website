import React from 'react';
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { MdManageAccounts } from "react-icons/md";

const Navbar = () => {
  return (
    
    <section>
        <div className='max-w-7xl mx-auto px-15 h-[14vh]'>
            <div className='py-7 flex items-center justify-between'>
                <div className=''>
                    <a href="#" className='text-zinc-800 text-3xl font-semibold'>Sh<span className='text-orange-500 text-3xl'>O</span>pping</a>
                </div>
                <div>
                    <ul className='flex items-center gap-x-10'>
                        <li className=''>
                            <a href="#" className='font-semibold tracking-wide text-orange-600 '>Home</a>
                        </li>
                        <li className=''>
                            <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600 '>Products</a>
                        </li>
                        <li className=''>
                            <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600 '>About</a>
                        </li>
                        <li className=''>
                            <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600 '>Contact</a>
                        </li>
                    </ul>
                </div>

                <div className='flex gap-x-2'>
                    <div className='text cursor-pointer '>
                        <FaHeart />                        
                    </div>
                    <div className='text-xl cursor-pointer'>
                       <FaCartShopping />
                    </div>
                    <div className='text-2xl cursor-pointer'>
                        <MdManageAccounts />
                    </div>

                </div>
                
                

            </div>
        </div>
    </section>
  )
}

export default Navbar;