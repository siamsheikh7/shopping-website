import React, { Suspense, lazy } from "react";

const ContactPageHero = lazy(() => import("../Component/ContactPage/ContactPageHero"));
const ContactPageAddress = lazy(() => import("../Component/ContactPage/ContactPageAddress"));
const ContactPageLocation = lazy(() => import("../Component/ContactPage/ContactPageLocation"));

const Contact = () => {
  return (
    <>
    
      <Suspense fallback={<div className="text-center p-4">Loading...</div>}>
        <ContactPageHero />
      </Suspense>

      
      <Suspense fallback={null}>
        <ContactPageAddress />
      </Suspense>

      <Suspense fallback={null}>
        <ContactPageLocation />
      </Suspense>
    </>
  );
};

export default Contact;
