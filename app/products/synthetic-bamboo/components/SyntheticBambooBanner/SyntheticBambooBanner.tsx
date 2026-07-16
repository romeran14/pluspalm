import { useRef } from "react";
import "./styles.css";
import Text from "@/app/components/shared_components/Text/Text";
import Bottom from "@/app/components/shared_components/Bottom/Bottom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollLottie from "@/app/components/Section1/ScrollLottie";
import Link from "next/link";

const SyntheticBambooBanner = () => {

  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Selecciona los elementos dentro del scope
    const textContainer = scopeRef.current?.querySelector(
      ".text-container_synthetic-bamboo"
    );
    const scrollDown = scopeRef.current?.querySelector(".scroll_down");
    const bannerCard = scopeRef.current?.querySelector(".banner_card");

    if (!textContainer || !scrollDown || !bannerCard) return;

    // Crea el timeline
    const tl = gsap.timeline({ paused: true });

    tl.to(textContainer, {
      opacity: 1,
      y: 0,
      ease: "power1",
      duration: 0.5,
      delay: 0.5,
    })
      
      .to(bannerCard, { opacity: 1, x: 0, ease: "power1", duration: 0.5 }, "<")
      .to(scrollDown, { opacity: 1, y: 0, ease: "power1", duration: 0.5, delay:0.5 }, "<")
    // Crea el ScrollTrigger directamente
    const trigger = ScrollTrigger.create({
      id: "synthetic-banner-trigger", // ID para depuración
      trigger: scopeRef.current,
      start: "top center",
      onEnter: () => tl.play(),
      // onLeaveBack: () => tl.reverse(), // Reversa al salir hacia arriba
      // onEnterBack: () => tl.play(),
    });

    // Limpieza de animaciones y triggers al desmontar el componente
    return () => {
      tl.kill();
      trigger.kill();
    };
  }, { scope: scopeRef });

  return (
    <section ref={scopeRef} className="banner-synthetic-bamboo">
      <div className="text-container_synthetic-bamboo">
        <Text
          variant="h1"
          color="white"
          extraClass="banner_header"
          fontSize="XL"
        >
          Synthetic Bamboo
        </Text>
      </div>
      <div className="banner_card blur_bg">
        <Text
          fontWeight="medium"
          fontSize="XS"
          color="white"
          style={{ marginBottom: "1rem" }}
        >
          We’ve mastered the look and feel of bamboo
        </Text>
        <Text color='white-opaque'>
          To ensure that your synthetic bamboo decorations looks true to the original
          while still offering the benefits of synthetic bamboo. With
          exacting control over color and style options, we’re able to match the
          aesthetic of your existing buildings.
        </Text>
        <Bottom
          textColor="white"
          style={{ marginTop: "15px" }}
          bgArrowColor="white"
          arrowColor="black"
        >
          <Link href={"/contact-us"}>Get bamboo</Link>
        </Bottom>
      </div>
      <div className="scroll_down">
        <ScrollLottie />
      </div>
    </section>
  );
};

export default SyntheticBambooBanner;