import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import "./styles.css";

const PulseBg = () => {
    const refPulse = useRef(null);

    useGSAP(() => {
        gsap.to(".ring", {
            // Animación optimizada con transform
            transform: "scale(2)",
            opacity: 0,
            duration: 4,
            repeat: -1,
            stagger: {
                each: 2,
                repeat: -1,
            }
        });

        return( () =>gsap.getTweensOf(".ring").forEach( tween => tween.kill()) ) 
    }, { scope: refPulse });

    return (
        <div ref={refPulse} className='pulse-bg'>
            <div className="ring"></div>
            <div className="ring"></div>
            <div className="ring"></div>
            <div className="ring"></div>
        </div>
    )
}

export default PulseBg;