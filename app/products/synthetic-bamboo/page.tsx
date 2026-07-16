"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { useGSAP } from '@gsap/react';
import Footer from "@/app/components/Footer/Footer";
import Section5 from "@/app/components/Section5/Section5";
import "./styles.css"
import SyntheticBambooBanner from "./components/SyntheticBambooBanner/SyntheticBambooBanner";
import BambooAdds from "./components/BambooAdds/BambooAdds";
import BenefitsOfSyntheticBamboo from "./components/BenefitsOfSyntheticBamboo/BenefitsOfSyntheticBamboo";
import { initEntranceAnimations } from "@/app/lib/animations/enter-exit-animation";



export default function Page() {

  // Creamos refs para el contenedor de la aplicación y el contenido
  const mainContent = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   window.scrollTo(0, 0); // Scrolls to the top-left corner
  // }, []);

  useGSAP(
    () => {
       const cleanup = initEntranceAnimations();
 
       return cleanup
    },
    {
      scope: mainContent,
      dependencies: [], // Mantén las dependencias si la lógica depende de ellas.
    },
  );


  return (

        <div  className="synthetic-bamboo" ref={mainContent}>
          <SyntheticBambooBanner/>
          <BambooAdds/>
          <BenefitsOfSyntheticBamboo/>
          <Section5  />
          <Footer />
        </div>

  );
}