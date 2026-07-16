"use client";

import { useEffect} from "react";
import Footer from "../components/Footer/Footer";
import Section5 from "../components/Section5/Section5";
import PrivacyText from "./components/AnchorText/PrivacyText";
import PrivacyPolicyBanner from "./components/PrivacyPolicyBanner/PrivacyPolicyBanner";
import "./styles.css"


export default function Page() {


  // useEffect(() => {
  //   window.scrollTo(0, 0); // Scrolls to the top-left corner
  // }, []);


  // Asegúrate de usar los refs corregidos en el JSX
  return (
        <div className="privacy-policy">
          <PrivacyPolicyBanner/>
          <PrivacyText/>
          <Section5 />
          <Footer />
        </div>
  );
}