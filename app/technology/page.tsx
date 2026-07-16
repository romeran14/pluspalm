"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from '@gsap/react';
import Footer from "../components/Footer/Footer";
import Section5 from "../components/Section5/Section5";
import TechnologyBanner from "./components/TechnologyBanner/TechnologyBanner";
import TheTechnologyBehind from "./components/TheTechnologyBehind/TheTechnologyBehind";
import BothSynthetic from "./components/BothSynthetic/BothSynthetic";
import { initEntranceAnimations } from "../lib/animations/enter-exit-animation";
import { EnterRightLeft } from "../lib/animations/enter-left-right";
import PdfSection from "./components/PdfSection/PdfSection";
import "./styles.css"



export default function Page() {

  const mainContent = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cleanupInitEntrance = initEntranceAnimations();
      const cleanupEnterRightLeft  = EnterRightLeft()

      return () => {
        cleanupInitEntrance(); // Llama a la primera función de limpieza
        cleanupEnterRightLeft(); // Llama a la segunda función de limpieza
      };
    },
    {
      scope: mainContent,
      dependencies: [], // Mantén las dependencias si la lógica depende de ellas.
    },
  );


  return (
        <div  className="technology" ref={mainContent} >
          <TechnologyBanner/>
          <BothSynthetic/>
          <TheTechnologyBehind/>
          <PdfSection/>
          <Section5 />
          <Footer />
        </div>
  );
}