"use client"
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";
import Section3 from './components/Section3/Section3';
//import Section4 from './components/Section4/Section4';
import Section5 from './components/Section5/Section5';
import Footer from './components/Footer/Footer';
import ImagesCarouselHome from './components/ImagesCarouselHome/ImagesCarouselHome';
import { useEffect } from "react";
import Testimonials from "./components/Testimonials/Testimonials";
import { initEntranceAnimations } from "./lib/animations/enter-exit-animation";



export default function Home() {

  useEffect(() => {

    const cleanupInitEntrance = initEntranceAnimations();

    return () => {
      cleanupInitEntrance(); 
    };

  }, []);

return (

        <div  className='home_page'>
            <Section1 />
            <Section2 />
            <Section3 />
            <Testimonials/>
            <Section5>
                <ImagesCarouselHome />
            </Section5>
            <Footer />
        </div>
);
}