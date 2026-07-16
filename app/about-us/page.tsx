"use client";

import { useRef } from "react"; 
import { useGSAP } from '@gsap/react';
import BannerAboutUs from "./components/BannerAboutUs/BannerAboutUs";
import WeAlsoGoSection from "./components/WeAlsoGo/WeAlsoGoSection";
import Footer from "../components/Footer/Footer";
import Section5 from "../components/Section5/Section5";
import OurSuccesfulStoryCarousel from "./components/OurSuccesfulStoryCarousel/OurSuccesfulStoryCarousel";
import HearFromOurClients from "./components/HearFromOurClients/HearFromOurClients";
import YouCanSee from "./components/YouCanSee/YouCanSee";
import { initEntranceAnimations } from "../lib/animations/enter-exit-animation";
import { EnterRightLeft } from "../lib/animations/enter-left-right";
import "./styles.css"


export default function Page() {
  
  // Creamos refs para el contenedor de la aplicación y el contenido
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

        <div id="about-us" ref={mainContent}>
          <BannerAboutUs />
          <WeAlsoGoSection />
          <OurSuccesfulStoryCarousel />
          <HearFromOurClients/>
          <YouCanSee/>
          <Section5  />
          <Footer />
        </div>

  );
}