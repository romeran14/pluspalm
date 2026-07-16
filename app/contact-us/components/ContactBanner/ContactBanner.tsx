

import { useRef } from "react";
import "./styles.css";
import Text from "@/app/components/shared_components/Text/Text";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ContactForm from "@/app/components/Section5/ContactForm/ContactForm";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ContactBanner = () => {
  
  const scopeRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!scopeRef.current) {
      return;
    }

    // Crear el timeline y guardarlo en una variable
    const tl = gsap.timeline({ paused: true });

    tl.to(".text-container_contact-us", {
      opacity: 1,
      y: 0,
      ease: "power1",
      duration: 0.5,
      delay: 0.5,
    },"<")


    // ScrollTrigger para controlar el timeline
    const createTrigger = () => ScrollTrigger.create({
      trigger: scopeRef.current,
      start: "top center", // cuando entra a la vista
      end: "bottom top+=60%",  // cuando sale de la vista
      onEnter: () => tl.play(),      // animación de entrada
      onLeave: () => { tl.reverse()},   // animación de salida
      onEnterBack: () => tl.play(),  // si vuelve a entrar
      onLeaveBack: () => tl.reverse(), // si sale hacia arriba
      scrub: false,
      id:'contact-trigger'
    });

   const timer =  setTimeout(() => {
      createTrigger()
    }, 100);

    return(() => {
      clearTimeout(timer)
      ScrollTrigger.getById("contact-trigger")?.kill()
    })
  }, { scope: scopeRef });

  return (
    <section ref={scopeRef} className="banner-contact-us">
        <div className="banner_box">

            <div className="text-container_contact-us">
                <Text variant="h1" color='white' extraClass="banner_header" fontSize="XXL" >Get in <br/> touch  <br className="show_mobile"/>with <br/>Pluspalm</Text>
            </div>

        </div>
        <div className="contact_form_box">
            <Text extraClass="banner_header" variant="h3" fontSize="L">Any <span className="yellow_span">questions</span>, or<br/> interested in becoming<br/> a distributor?</Text>
            <Text extraClass="banner_text" fontSize="XS">Contact us <span className="yellow_span">and our team at Pluspalm will get back to you</span> as soon as possible.</Text>
            <ContactForm blackButton/>
        </div>
        

    </section>
  )
}

export default ContactBanner