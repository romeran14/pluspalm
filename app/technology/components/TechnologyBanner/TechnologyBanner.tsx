import { useRef } from "react";
import "./styles.css";
import Text from "@/app/components/shared_components/Text/Text";
import Bottom from "@/app/components/shared_components/Bottom/Bottom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollLottie from "@/app/components/Section1/ScrollLottie";
import Link from "next/link";

const TechnologyBanner = () => {

  const scopeRef = useRef<HTMLDivElement>(null)
  //const tl = useRef<gsap.core.Timeline>(null)

  useGSAP(() => {
    if (!scopeRef.current) {
      console.log("NO SCOPE")
      return;
    }

        const textContainer = scopeRef.current?.querySelector(".text-container_technology");
    const scrollDown = scopeRef.current?.querySelector('.scroll_down');

        if (!textContainer || !scrollDown ) return;
    // Crear el timeline y guardarlo en una variable
        // Create the timeline
    const tl = gsap.timeline({ paused: true });

    tl.to(textContainer, {
      opacity: 1,
      y: 0,
      ease: "power1",
      duration: 0.5,
      delay: 0.5,
      
    },"<")
      .to(
        scrollDown,
        {
          opacity: 1,
          y: 0,
          ease: "power1",
          duration: 0.5,
          delay: 0.5,
        },
        "<"
      )

    // ScrollTrigger para controlar el timeline
    const trigger = ScrollTrigger.create({
      trigger: scopeRef.current,
      //markers:true,
      start: "top center", // cuando entra a la vista
      //end: "bottom top+=60%",  // cuando sale de la vista
      onEnter: () => tl.play(),      // animación de entrada
      //onLeave: () => { tl.current!.reverse()},   // animación de salida
      //onEnterBack: () => tl.current!.play(),  // si vuelve a entrar
      scrub: false,
      //animation:tl.current!,
      id:"tech-trigger",
      once:true,
    });


    return(() => {
      tl.kill()
       trigger.kill();

    })

  }, { scope: scopeRef });

  return (
    <section ref={scopeRef} className="banner-technology">
      <div className="text-container_technology">
        <Text variant="h1" color='white' extraClass="banner_header" fontSize="XL" ><span>Developing advanced</span><br/> <span>synthetic solutions</span><br/> for tomorrow</Text>
        <Bottom borderColor="dark-border" bgArrowColor="yellow" arrowColor="white" bgColor="black" textColor="white"><Link href={"/contact-us"}><span className="hide-mobile">Get synthetic thatch roofing</span><span className="show-mobile">Contact us today</span></Link> </Bottom>
      </div>

      <div className="scroll_down">
        <ScrollLottie/>
      </div>
    </section>
  )
}

export default TechnologyBanner;