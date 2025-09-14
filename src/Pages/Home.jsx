import React, { Suspense, lazy } from "react";

const Hero = lazy(() => import("../Component/HomePage/Hero"));
const Offers = lazy(() => import("../Component/HomePage/Offers"));
const Category = lazy(() => import("../Component/HomePage/Category"));
const Product = lazy(() => import("../Component/HomePage/Product"));
const TodayOffer = lazy(() => import("../Component/HomePage/TodayOffer"));
const TodayOfferSecond = lazy(() => import("../Component/HomePage/TodayOfferSecond"));
const Test = lazy(() => import("../Component/HomePage/Test"));
const Banner = lazy(() => import("../Component/HomePage/Banner"));
const TrendingProdcuts = lazy(() => import("../Component/HomePage/TrendingProdcuts"));
const ProductBanner = lazy(() => import("../Component/HomePage/ProductBanner"));
const AppsBanner = lazy(() => import("../Component/HomePage/AppsBanner"));
const Brand = lazy(() => import("../Component/HomePage/Brand"));
const OurBrand = lazy(() => import("../Component/HomePage/OurBrand"));

const Home = () => {
  return (
    <>
      <Suspense fallback={<div className="text-center p-4">Loading...</div>}>
        <Hero />
      </Suspense>

      
      <Suspense fallback={<div className="text-center p-4">Loading...</div>}>
        <Offers />
      </Suspense>

      <Suspense fallback={null}>
        <Category />
      </Suspense>

      <Suspense fallback={null}>
        <TodayOffer />
      </Suspense>

      <Suspense fallback={null}>
        <TodayOfferSecond />
      </Suspense>

      <Suspense fallback={null}>
        <Test />
      </Suspense>

      <Suspense fallback={null}>
        <Banner />
      </Suspense>

      <Suspense fallback={null}>
        <TrendingProdcuts />
      </Suspense>

      <Suspense fallback={null}>
        <ProductBanner />
      </Suspense>

      <Suspense fallback={null}>
        <Product />
      </Suspense>

      <Suspense fallback={null}>
        <AppsBanner />
      </Suspense>

      <Suspense fallback={null}>
        <Brand />
      </Suspense>

      <Suspense fallback={null}>
        <OurBrand />
      </Suspense>

      
    </>
  );
};

export default Home;
