import React from 'react';
import ProductPageHero from '../Component/ProductPage/ProductPageHero';
import ProductPageCategory from '../Component/ProductPage/ProductPageCategory';
import OurAllProducts from '../Component/ProductPage/OurAllProducts';
import OurBrand from '../Component/HomePage/OurBrand';
import Brand from '../Component/HomePage/Brand';
import AppsBanner from '../Component/HomePage/AppsBanner'

const Products = () => {
  return (
    <>
    <ProductPageHero/>
    <ProductPageCategory/>
    <OurAllProducts/>
    <AppsBanner/>
    <Brand/>
    <OurBrand/>

    </>
  )
}

export default Products;