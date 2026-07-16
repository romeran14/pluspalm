"use client";


import Footer from "../components/Footer/Footer";
import Section5 from "../components/Section5/Section5";
import TermsConditionsBanner from "./components/TermsConditionsBanner/TermsConditionsBanner";
import AnchorText from "./components/AnchorText/AnchorText";
import "./styles.css"
import { useEffect, useLayoutEffect } from "react";


export default function Page() {
  

  // useEffect(() => {
  //   window.scrollTo(0, 0); // Scrolls to the top-left corner
  // }, []);
  return (
        <div className="terms-conditions" >
          <TermsConditionsBanner/>
          <AnchorText/>
          <Section5 />
          <Footer />
        </div>
  );
}