import { useRef } from "react";
import "./styles.css";
import Text from "@/app/components/shared_components/Text/Text";
import Bottom from "@/app/components/shared_components/Bottom/Bottom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollLottie from "@/app/components/Section1/ScrollLottie";
import Link from "next/link";


const ProductPalmBanner = () => {
  
  const homeCardRef = useRef<HTMLDivElement>(null)
  const scopeRef = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline>(null)

  useGSAP(() => {
    if (!scopeRef.current) {
      return;
    }

    // Crear el timeline y guardarlo en una variable
    tl.current = gsap.timeline({ paused: true });

    tl.current.to(".text-container_product_palm", {
      opacity: 1,
      y: 0,
      ease: "power1",
      duration: 0.5,
      delay: 0.5,
    },"<")

      .to(
        homeCardRef.current,
        {
          opacity: 1,
          x: 0,
          ease: "power1",
          duration: 0.5,
        },
        "<"
      ).to(
        ".scroll_down",
        {
          opacity: 1,
          y: 0,
          ease: "power1",
          duration: 0.5,
          delay:0.5
        },
        "<"
      )

    // ScrollTrigger para controlar el timeline
    // const createTrigger = () => ScrollTrigger.create({
    //   id:"product-banner-strigger",
    //   trigger: scopeRef.current,
    //   start: "top center", // cuando entra a la vista
    //   end: "bottom top+=60%",  // cuando sale de la vista
    //   onEnter: () => tl.current!.play(),      // animación de entrada
    //   onLeave: () => { tl.current!.reverse()},   // animación de salida
    //   onEnterBack: () => tl.current!.play(),  // si vuelve a entrar
    //   animation:tl.current!,
    //   //scrub: false,
    // });

    // const timer = setTimeout(() => {
    //   createTrigger()
    // }, 90);

    const initialAnimation = () =>{
      tl.current?.play()
    }

    window.addEventListener('loaderExitComplete', initialAnimation)

    return(() => {
      // clearTimeout(timer)
      // ScrollTrigger.getById("product-banner-strigger")?.kill()
      window.removeEventListener('loaderExitComplete', initialAnimation);
      tl.current?.kill()
    })
  }, { scope: scopeRef });

  return (
    <section ref={scopeRef} className="banner-product-palm">
      <div className="text-container_product_palm">
        <Text variant="h1" color='white' extraClass="banner_header" fontSize="XL" >Synthetic Palm<br/> Thatch Roofing</Text>
      </div>
      <div ref={homeCardRef} className="banner_card">
        <Text fontWeight='medium'  fontSize='XS' color='white' style={{marginBottom:"1rem"}} >
            Synthetic palm roofing is a durable and long-lasting alternative to natural palm thatch roofing.
        </Text>
        <Text color='white-opaque'>
            The product is made from high-density polyethylene, which is proven to withstand harsh elements such as wind and pounding rain. 
        </Text>
        <Bottom textColor='white' style={{marginTop:"15px"}} bgArrowColor='white' arrowColor='black'>
          <Link href={"/contact-us"}>
            Get palm thatch roofing
          </Link>
        </Bottom>

      </div>
      <div className="scroll_down">
        <ScrollLottie/>
      </div>
    </section>
  )
}

export default ProductPalmBanner