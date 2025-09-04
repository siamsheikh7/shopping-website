import React from 'react';
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { MdManageAccounts } from "react-icons/md";
import o_img from '../../assets/O-img.png';

const Navbar = () => {
  return (
    
    <section className='bg-rose-500 text-white'>
        <div className='max-w-7xl mx-auto px-15 h-[14vh]'>
            <div className='py-7 flex items-center justify-between'>
                <div className=''>
                    <a href="#" className='flex text-white-800 justify-center items-center text-3xl font-semibold'>Sh<span className='items-center'><img className='flex items-center justify-center w-7 h-7' src={o_img} alt="" /></span>pping</a>
                </div>
                <div>
                    <ul className='flex items-center gap-x-10'>
                        <li className=''>
                            <a href="#" className='font-semibold tracking-wide text-zinc-900 '>Home</a>
                        </li>
                        <li className=''>
                            <a href="#" className='font-semibold tracking-wide text-white-800 hover:text-zinc-900 transition duration-500'>Products</a>
                        </li>
                        <li className=''>
                            <a href="#" className='font-semibold tracking-wide text-white-800 hover:text-zinc-900 transition duration-500'>About</a>
                        </li>
                        <li className=''>
                            <a href="#" className='font-semibold tracking-wide text-white-800 hover:text-zinc-900 transition duration-500'>Contact</a>
                        </li>
                    </ul>
                </div>

                <div className='flex gap-x-2'>
                    <div className='text-xl cursor-pointer'>
                        <IoSearch />
                    </div>
                    <div className='text-xl cursor-pointer '>
                        <FaHeart />                        
                    </div>
                    <div className='text-xl cursor-pointer'>
                       <FaCartShopping />
                    </div>
                   

                </div>
                
                

            </div>
        </div>
    </section>
  )
}

export default Navbar;