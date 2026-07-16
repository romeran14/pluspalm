import { useRef } from "react";
import Text from "@/app/components/shared_components/Text/Text";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollLottie from "@/app/components/Section1/ScrollLottie";
import "./styles.css";

const PrivacyPolicyBanner = () => {
  
  const scopeRef = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline>(null)

  useGSAP(() => {
    if (!scopeRef.current) {
      return;
    }

    // Crear el timeline y guardarlo en una variable
    tl.current = gsap.timeline({ paused: true });

    tl.current.to(".text-container_privacy_policy", {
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
      id:'BANNER-policy'
    })}
    const timeout = setTimeout(createSmoother, 100);

     return(
      () => { 
        clearTimeout(timeout)
        ScrollTrigger.getById('BANNER-policy')?.kill()
        tl.current?.kill()
      }
     )
  }, { scope: scopeRef });

  return (
    <section ref={scopeRef} className="banner-privacy_policy">
      <div className="text-container_privacy_policy">
        <Text variant="h1" color='white' extraClass="banner_header" fontSize="XL" >Privacy<br className="show_mobile"/> Policy</Text>
      </div>
      <div className="scroll_down">
        <ScrollLottie/>
      </div>
    </section>
  )
}

export default PrivacyPolicyBanner