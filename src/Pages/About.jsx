import React, { Suspense, lazy } from "react";

const AboutPageHero = lazy(() => import("../Component/AboutPage/AboutPageHero"));
const AboutPageInfo = lazy(() => import("../Component/AboutPage/AboutPageInfo"));
const AboutPageMoreInfo = lazy(() => import("../Component/AboutPage/AboutPageMoreInfo"));
const AboutPageCompany = lazy(() => import("../Component/AboutPage/AboutPageCompany"));
const AboutPageOrderInfo = lazy(() => import("../Component/AboutPage/AboutPageOrderInfo"));
const AboutPageNewsLetter = lazy(() => import("../Component/AboutPage/AboutPageNewsLetter"));
const AboutPageQustion = lazy(() => import("../Component/AboutPage/AboutPageQustion"));

const About = () => {
  return (
    <>
      
      <Suspense fallback={<div className="text-center p-4">Loading...</div>}>
        <AboutPageHero />
      </Suspense>

      <Suspense fallback={null}>
        <AboutPageInfo />
      </Suspense>

      <Suspense fallback={null}>
        <AboutPageMoreInfo />
      </Suspense>

      <Suspense fallback={null}>
        <AboutPageCompany />
      </Suspense>

      <Suspense fallback={null}>
        <AboutPageOrderInfo />
      </Suspense>

      <Suspense fallback={null}>
        <AboutPageNewsLetter />
      </Suspense>

      <Suspense fallback={null}>
        <AboutPageQustion />
      </Suspense>
    </>
  );
};

export default About;
