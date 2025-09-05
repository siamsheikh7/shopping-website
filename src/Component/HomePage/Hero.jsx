import React from 'react';
import hero_img from '../../assets/hero.png';

const Hero = () => {
  return (
    <section className='bg-rose-50 pt-20'>
        <div className='max-w-6xl min-h-screen mx-auto px-10 flex-row items-center'>
            <div className=''>
                <div className='flex justify-center items-center'>
                    <div className='flex-1'>
                        <div className=''>
                            <p className='w-45 p-1 justify-center items-center text-center rounded-2xl text-zinc-800 bg-rose-300'>Your Best Products...</p>
                        </div>
                        <div>
                            <h1 className='text-5xl/14 mt-5 font-semibold tracking-wide text-zinc-800 line-height-1'>Find Everything You <br/> Need Online with<br/> Quality</h1>
                            <p className='text-zinc-600 mt-6 w-120'>Discover a seamless online shopping experience with trendy fashion, electronics, groceries, and lifestyle products. Enjoy unbeatable prices, secure payments .</p>
                            <button className='mt-5'><a href="#" className='bg-gradient-to-b from-rose-400 to-rose-500 px-4 py-2.5 text-lg rounded-lg text-white items-center transition-all duration-300 hover:scale-105 hover:to-rose-600'>Get Started</a></button>
                        </div>                    
                    </div>
                    <div className='flex-1'>                     
                            <img src={hero_img} alt="" />                        
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero;