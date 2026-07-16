"use client";

import { useEffect,  useRef } from "react";
import { useGSAP } from '@gsap/react';
import Footer from "@/app/components/Footer/Footer";
import Section5 from "@/app/components/Section5/Section5";
import ProductPalmBanner from "./components/ProductPalmBanner/ProductPalmBanner";
import ImageSequence from "./components/ImageSequence/ImageSequence";
import BenefitsOfSynthetic from "./components/BenefitsOfSynthetic/BenefitsOfSynthetic";
import BetterPerformance from "./components/BetterPerformance/BetterPerformance";
import InfiniteColor from "./components/InfiniteColor/InfiniteColor";
import "./styles.css"
import { initEntranceAnimations } from "@/app/lib/animations/enter-exit-animation";
import { EnterRightLeft} from "@/app/lib/animations/enter-left-right";


export default function Page() {


  // Creamos refs para el contenedor de la aplicación y el contenido
  const mainContent = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   window.scrollTo(0, 0); // Scrolls to the top-left corner
  // }, []);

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
      <div id="product-palm" className="product-palm" ref={mainContent}>
        <ProductPalmBanner/>
        <BetterPerformance/>
        <ImageSequence />
        <BenefitsOfSynthetic />
        <InfiniteColor/>
        <Section5 />
        <Footer />
      </div>
  );
}