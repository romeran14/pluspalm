import { useRef } from "react";
import Text from "@/app/components/shared_components/Text/Text";
import Bottom from "@/app/components/shared_components/Bottom/Bottom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import "./styles.css";
import ScrollLottie from "@/app/components/Section1/ScrollLottie";
import Link from "next/link";

const BannerAboutUs = () => {
  
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Select elements within the scope
    const textContainer = scopeRef.current?.querySelector('.text-container_about_us');
    const scrollDown = scopeRef.current?.querySelector('.scroll_down');
    const bannerCard = scopeRef.current?.querySelector('.banner_card');

    if (!textContainer || !scrollDown || !bannerCard) return;

    // Create the timeline
    const tl = gsap.timeline({ paused: true });

    tl.to(textContainer, { opacity: 1, y: 0, ease: "power1", duration: 0.5, delay: 0.5 }) 
      .to(bannerCard, { opacity: 1, x: 0, ease: "power1", duration: 0.5 }, "<")
      .to(scrollDown, { opacity: 1, y: 0, ease: "power1", duration: 0.5, delay:0.5 }, "<")
      
    // ✅ Create the ScrollTrigger directly, without setTimeout.
    const trigger = ScrollTrigger.create({
      id: "about-us-banner-trigger", // Using an ID is great for debugging!
      trigger: scopeRef.current,
      start: "top center",
      onEnter: () => tl.play(),
      // onLeaveBack: () => tl.reverse(), // Reverse when scrolling up past the start
      // onEnterBack: () => tl.play(),
      once:true
    });

    // ✅ useGSAP's cleanup function is the perfect place for this.
    // It runs automatically when the component unmounts (e.g., on route change).
    return () => {
      tl.kill();
      trigger.kill();
    };

  }, { scope: scopeRef });


  return (
    <section ref={scopeRef} className="banner-about-us">
      <div className="text-container_about_us">
        <Text variant="h1" color='white' extraClass="banner_header" fontSize="XL" >About Pluspalm</Text>
      </div>
      <div  className="banner_card">
        <Text fontWeight='medium'  fontSize='XS' color='white' style={{marginBottom:"1rem"}} >
            When it comes to synthetic roofing supplies, Pluspalm  has you covered!
        </Text>
        <Text color='white-opaque'>
            A global leader in premium synthetic thatch roofing and artificial bamboo, delivering durable, authentic, and innovative solutions for exceptional architectural designs.
        </Text>
        <Bottom textColor='white' style={{marginTop:"15px"}} bgArrowColor='white' arrowColor='black'>
          <Link href={"/contact-us"}>
            Contact Us today
          </Link>
        </Bottom>

      </div>
      <div className="scroll_down">
        <ScrollLottie/>
      </div>

    </section>
  )
}

export default BannerAboutUs