"use client"
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from "@gsap/react";
import "./styles.css";
import Text from '../shared_components/Text/Text';
import Bottom from '../shared_components/Bottom/Bottom';
import { useDebouncedValue, useViewportSize } from '@mantine/hooks';
import { Elastic } from 'gsap';
import { Back } from 'gsap';
import PulseBg from './PulseBg/PulseBg';
import Link from 'next/link';



const Section3 = () => {

    const containerRef = useRef(null);

    const viewportSize = useViewportSize();
    const [debouncedViewportSize] = useDebouncedValue(viewportSize, 500)
    const isMobile = debouncedViewportSize.width < 768;
    const tl = useRef<gsap.core.Timeline>(null)

    useGSAP(() => {

        tl.current = gsap.timeline({ });
         gsap.set(".yellow_marker",
            {opacity:0}
         )
        // Todas estas animaciones se inician al mismo tiempo.
        tl.current.to(".section3 .enter_animation",
            {
            translateY: 0,
            opacity: 1,
            duration: 0.1,
          //  stagger: 0.125,
              ease: "power2.out"
        })
        .fromTo(".planet_image", {
            transform: "rotate(-60deg)",
            ease: 'power4.in'
        }, {
            transform: "rotate(0deg)",
            duration: 0.4
        }, "<") 
        .to(`${isMobile? ".label_marker":'.label_animation'}`,
        {
            opacity: 1,
            translateY: 0,
            duration: 0.1,
              ease: "power2.out"
        }, "<") 

      const bounceEffect = gsap.timeline()
      .from(".yellow_marker", {
            opacity: 0,
            scale: 0,
            duration:0.35,
            //delay:0.25,
             ease: 'elastic.out',
        }) 
      .fromTo(".yellow_marker", 
            {
            duration: 0.5,
            opacity: 1,
            scale: 0.9,
            ease: Back.easeOut.config(0.8),
        },
        {
            opacity: 1,
            scale: 1.2,
            ease: Elastic.easeOut.config(1, 0.3), 
            repeat: -1,
            repeatDelay: 2,
        
        },">")
        const createTrigger = () =>  ScrollTrigger.create({
            id:"entrance-effect",
            trigger: containerRef.current,
            start:  "top 30%",//prevSectionOffset + scrollDistance + 300 + 2000,
            once:false,
            scrub:true,
            //@ts-expect-error dev
            animation:tl.current
        });



            // ScrollTrigger para controlar el timeline
        ScrollTrigger.create({
            id:"bounce-effect",
            trigger: containerRef.current,
            start: "top 10%",
            end: "bottom bottom",  // cuando sale de la vista
            onEnter: () =>bounceEffect.play(),      // animación de entrada
            onLeaveBack: () => bounceEffect.pause().progress(0), // si sale hacia arriba
            scrub: false,
            animation: bounceEffect,
            //markers:true
        });
        const timeout = setTimeout(() => {
            createTrigger()
        }, 100);

        return(() => {
            clearTimeout(timeout)
            ScrollTrigger.getById("entrance-effect")?.kill()
            ScrollTrigger.getById("bounce-effect")?.kill()
            tl.current?.kill()
        })
    }, { scope: containerRef/*, dependencies:[viewportSize]*/ });


    return (
        <section ref={containerRef} className="section section3">
            <Text variant='h2' extraClass='header_section3 enter_animation' fontSize='L'>
                {isMobile ? <><>Eco-Friendly roofing<br/> solutions for a<br/> sustainable future</></> :<>Eco-Friendly roofing solutions<br/> for a sustainable future</>}
                
            </Text>
            <Text extraClass='key_benefits enter_animation'  fontWeight='regular'>
                Key benefits such as reduced environmental impact, fire resistance and UV resistant.
            </Text>
            <div className='enter_animation'>
                <Bottom  borderColor='dark-border' bgColor='white' bgArrowColor='yellow'>
                   <Link href="/technology">Learn about our technology</Link>
                </Bottom>
            </div>

            <div className="planet_container">
                <img loading='lazy' src={isMobile?"/images/planet_mobile.png" :"/images/planet_mobile.png"} className='planet_image'  alt='planet image'/>
                
                <div className="yellow_marker marker_1"></div>
                <div className="yellow_marker marker_2"></div>
                <div className="yellow_marker marker_3"></div>
                <div className="yellow_marker marker_4"></div>
                <div className="yellow_marker marker_5"></div>
                <div className="yellow_marker marker_6"></div>

                <div className="label_marker label_2 label_animation">
                    <span>eco-friendlys resorts</span>
                </div>
                <div className="label_marker label_4 label_animation">
                     <span>sustainable homes</span>
                </div>
                <div className="label_marker label_5">
                   
                    <span>atraction park</span>
                </div>
                <div className="label_marker label_6">
                    <span>fire resistant for cruise ship<br/> like eco-friendly resort</span>
                </div>
            </div>
            <PulseBg/>
        </section>
    );
};

export default Section3;