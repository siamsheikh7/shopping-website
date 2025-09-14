import React, { Suspense, lazy } from "react";


const ProductPageHero = lazy(() => import("../Component/ProductPage/ProductPageHero"));
const ProductPageCategory = lazy(() => import("../Component/ProductPage/ProductPageCategory"));
const OurAllProducts = lazy(() => import("../Component/ProductPage/OurAllProducts"));
const AppsBanner = lazy(() => import("../Component/HomePage/AppsBanner"));
const Brand = lazy(() => import("../Component/HomePage/Brand"));
const OurBrand = lazy(() => import("../Component/HomePage/OurBrand"));

const Products = () => {
  return (
    <>
   
      <Suspense fallback={<div className="text-center p-4">Loading...</div>}>
        <ProductPageHero />
      </Suspense>

    
      <Suspense fallback={null}>
        <ProductPageCategory />
      </Suspense>

      
      <Suspense fallback={<div className="text-center p-6">Loading products...</div>}>
        <OurAllProducts />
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

export default Products;
