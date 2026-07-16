"use client";

import { gsap } from "@/app/lib/gsapConfig";

export const initEntranceAnimations = () => {
  const triggers = [];
  let animationTimeout; // Variable para guardar el ID del timeout

  // Envolvemos toda la lógica de creación de animaciones en un setTimeout
  animationTimeout = setTimeout(() => {
    
    gsap.utils.toArray(".fade-in-out").forEach((el) => {
      const t = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "top 50%",
          id: "fade-in-out-st",
          scrub:0.5,
          //markers: process.env.NODE_ENV === "development",
          //onLeaveBack: ({ animation }) => animation.reverse(),
        },
      })
      .fromTo(el,
        { y: 20, autoAlpha: 0, duration: 0.15, delay:0.035, ease: "power1" },
        { y: 0, autoAlpha: 1, duration: 0.15, delay:0.05, ease: "power1" }
      );

      triggers.push(t);
    });

    gsap.utils.toArray(".fade-in-out-reverse").forEach((el) => {
      const t = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "top 50%",
          id: "fade-in-out-reverse-st",
          scrub:1,
          //markers: process.env.NODE_ENV === "development",
          //onLeaveBack: ({ animation }) => animation.reverse(),
        },
      })
      .fromTo(el,
        { y: 20, autoAlpha: 0, duration: 0.15, delay:0.035, ease: "power1" },
        { y: 0, autoAlpha: 1, duration: 0.15,  delay:0.05, ease: "power1" }
      );

      triggers.push(t);
    });

  }, 100); // 50 milisegundos de retraso

  // La función de limpieza ahora debe manejar tanto el timeout como las animaciones
  return () => {
    // 1. Limpiamos el timeout. Si el componente se desmonta antes de 50ms,
    // el código de animación de arriba nunca se ejecutará.
    clearTimeout(animationTimeout);

    // 2. Limpiamos cualquier animación que SÍ se haya creado
    // (si el componente se desmonta DESPUÉS de 50ms).
    triggers.forEach((t) => {
      if (t.scrollTrigger) {
        t.scrollTrigger.kill();
      }
      t.kill();
    });
    
    // 3. Vaciamos el array para liberar memoria.
    triggers.length = 0;
  };
};