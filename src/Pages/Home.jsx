import React from 'react'
import Hero from '../Component/HomePage/Hero';
import Offers from '../Component/HomePage/Offers';
import Category from '../Component/HomePage/Category';
import Product from '../Component/HomePage/Product';
import TodayOffer from '../Component/HomePage/TodayOffer';
import TodayOfferSecond from '../Component/HomePage/TodayOfferSecond';
import Test from '../Component/HomePage/Test';
import Banner from '../Component/HomePage/Banner';
import TrendingProdcuts from '../Component/HomePage/TrendingProdcuts';
import ProductBanner from '../Component/HomePage/ProductBanner';
import AppsBanner from '../Component/HomePage/AppsBanner';
import Brand from '../Component/HomePage/Brand';
import OurBrand from '../Component/HomePage/OurBrand';


const Home = () => {
  return (
    <>
    <Hero/>
    <Offers/>
    <Category/>
    <TodayOffer/>
    <TodayOfferSecond/>
    <Test/>
    <Banner/>
    <TrendingProdcuts/>
    <ProductBanner/>
    <Product />
    <AppsBanner/>
    <Brand/>
    <OurBrand/>
    
        
    </>
  )
}

export default Home;