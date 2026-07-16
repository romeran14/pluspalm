import Lottie from "lottie-react";
import lottieData from "./scroll_down.json";
import Text from "../shared_components/Text/Text";
import { memo, useRef } from "react";
import { useIntersectionObserver } from "../../hooks/useInterceptorObserver";

const ScrollLottie = () => {
  const lottieRef = useRef(null); // Ref para la instancia de Lottie

  // Usa el hook useIntersectionObserver
  const [containerRef, isIntersecting] = useIntersectionObserver({
    options: {
      root: null, // Usa el viewport como root
      rootMargin: "0px", // Sin margen adicional
      threshold: 0.5, // Al menos el 50% del elemento debe estar visible
    },
    onIntersect: () => {
      // Opcional: puedes ejecutar algo cuando el elemento entre por primera vez
   
    },
  });

  // Controla la animación de Lottie según el estado de visibilidad
  if (lottieRef.current) {
    if (isIntersecting) {
      //@ts-expect-error dev
      lottieRef.current.play(); // Reanuda la animación
    } else {
      //@ts-expect-error dev
      lottieRef.current.pause(); // Pausa la animación
    }
  }

  return (
    <div className="scroll-lotti" ref={containerRef}>
      <Lottie
        className="lotti_scroll_down"
        animationData={lottieData}
        loop={true}
        lottieRef={lottieRef} // Asigna la referencia de Lottie
      />
      <Text
        fontWeight="medium"
        fontSize="XXS"
        color="white"
        extraClass="scroll-lotti-text"
      >
        Scroll Down
      </Text>
    </div>
  );
};

export default memo(ScrollLottie);