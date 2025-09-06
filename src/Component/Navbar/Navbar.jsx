import React, { useState } from 'react';
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import o_img from '../../assets/O-img.png';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [menu, SetMenu] = useState('Home');

  return (
    <nav className='fixed top-0 left-0 w-full bg-rose-500 text-white shadow-md z-50'>
      <div className='max-w-7xl mx-auto px-6 md:px-10 h-[14vh] flex items-center justify-between'>
        
       
        <a href="#" className='flex items-center text-3xl font-semibold'>
          Sh
          <span className='mx-1'>
            <img className='w-7 h-7' src={o_img} alt="logo" />
          </span>
          pping
        </a>

        <ul className='hidden md:flex items-center gap-x-10'>
          <li onClick={()=>{SetMenu('Home')}}><a href="#" className='font-semibold tracking-wide hover:text-zinc-200 transition'><Link to='/'>Home</Link></a></li>
          <li onClick={()=>{SetMenu('products')}}><a href="#" className='font-semibold tracking-wide hover:text-zinc-200 transition'><Link to='/products'>Products</Link></a></li>
          <li onClick={()=>{SetMenu('about')}}><a href="#" className='font-semibold tracking-wide hover:text-zinc-200 transition'><Link to='/about'>About</Link></a></li>
          <li onClick={()=>{SetMenu('contact')}}><a href="#" className='font-semibold tracking-wide hover:text-zinc-200 transition'><Link to='/contact'>Contact</Link></a></li>
        </ul>

        {/* Icons */}
        <div className='hidden md:flex items-center gap-4 text-xl'>
          <IoSearch className='cursor-pointer' />
          <FaHeart className='cursor-pointer' />
          <FaCartShopping className='cursor-pointer' />
        </div>

        {/* Mobile Toggle */}
        <div className='md:hidden flex items-center'>
          <button onClick={() => setIsOpen(!isOpen)} className='text-2xl focus:outline-none'>
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden bg-rose-500 w-full px-6 py-4 flex flex-col gap-4 shadow-lg'>
          <a href="#" className='font-semibold tracking-wide text-white hover:text-zinc-200 transition'>Home</a>
          <a href="#" className='font-semibold tracking-wide text-white hover:text-zinc-200 transition'>Products</a>
          <a href="#" className='font-semibold tracking-wide text-white hover:text-zinc-200 transition'>About</a>
          <a href="#" className='font-semibold tracking-wide text-white hover:text-zinc-200 transition'>Contact</a>
          <div className='flex items-center gap-4 mt-2 text-xl'>
            <IoSearch className='cursor-pointer' />
            <FaHeart className='cursor-pointer' />
            <FaCartShopping className='cursor-pointer' />
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar;
