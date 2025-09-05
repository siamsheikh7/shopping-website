import React from 'react';
import Background_img from "../../assets/Banner_1.jpg";

const ProductBanner = () => {
  return (
    <section className=''>
        <div className='relative w-full h-[200px] md:h-[300px] lg:h-[300px] overflow-hidden mt-15'
        style={{
                backgroundImage: `url(${Background_img})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}>
            <div>

            </div>
        </div>
    </section>
  )
}

export default ProductBanner;