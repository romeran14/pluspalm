import { useRef } from "react";
import Text from "@/app/components/shared_components/Text/Text";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import "./styles.css";
import ScrollLottie from "@/app/components/Section1/ScrollLottie";


const TermsConditionsBanner = () => {
  
  const scopeRef = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline>(null)

  useGSAP(() => {
    // if (!scopeRef.current) {
    //   return;
    // }

    // Crear el timeline y guardarlo en una variable
    tl.current = gsap.timeline({ paused: true });

    tl.current.to(".text-container_terms-conditions", {
      opacity: 1,
      y: 0,
      ease: "power1",
      duration: 0.5,
      delay: 0.5,
    },"<")
      .to(
        ".scroll_down",
        {
          opacity: 1,
          y: 0,
          ease: "power1",
          duration: 0.5,
        },
        "<"
      )


    // ScrollTrigger para controlar el timeline
    const createSmoother = () => { ScrollTrigger.create({
      trigger: scopeRef.current,
      start: "top center", // cuando entra a la vista
      end: "bottom top+=60%",  // cuando sale de la vista
      onEnter: () => {tl.current!.play()},      // animación de entrada
      //onLeave: () => { tl.current!.reverse()},   // animación de salida
      //onEnterBack: () => tl.current!.play(),  // si vuelve a entrar
      //onLeaveBack: () => tl.reverse(), // si sale hacia arriba
      //markers:true,
      scrub: false,
      once:true,
      animation:tl.current!,
      id:'BANNER-terms'
    })}
    const timeout = setTimeout(createSmoother, 100);

     return(
      () => { 
        tl.current?.kill()
        clearTimeout(timeout)
        ScrollTrigger.getById('BANNER-terms')?.kill()
      }
     )
  }, { scope: scopeRef });

  return (
    <section ref={scopeRef} className="banner-terms_conditions">
      <div className="text-container_terms-conditions">
        <Text variant="h1" color='white' extraClass="banner_header" fontSize="XL" >Terms &<br className="show_mobile"/> Conditions</Text>
      </div>
      <div className="scroll_down">
          <ScrollLottie/>
      </div>
    </section>
  )
}

export default TermsConditionsBanner