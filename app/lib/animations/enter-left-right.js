"use client";

import { gsap } from "@/app/lib/gsapConfig";

export const EnterRightLeft = () => {
  const triggers = [];
  let animationTimeout; // Variable para guardar el ID del timeout

  // Envolvemos toda la lógica de creación de animaciones en un setTimeout
  animationTimeout = setTimeout(() => {
    
    gsap.utils.toArray(".enter-left").forEach((el) => {
      const t = gsap.timeline({
        scrollTrigger: {
          trigger: el,
           start: "top bottom",
            end: "top 30%",
          id: "fade-in-out-st",
          scrub:1,
          //markers: process.env.NODE_ENV === "development",
          //onLeaveBack: ({ animation }) => animation.reverse(),
        },
      })
      .fromTo(el,
        { x: -15, autoAlpha: 0,  duration: 1, delay:0.1 , ease: "power1.inOut"},
        { x: 0, autoAlpha: 1, duration: 1, delay:0.1, ease: "power1.inOut" }
      );

      triggers.push(t);
    });

    gsap.utils.toArray(".enter-right").forEach((el) => {
      const t = gsap.timeline({
        scrollTrigger: {
          trigger: el,
     start: "top bottom",
            end: "top 30%",
          id: "fade-in-out-reverse-st",
          //markers: process.env.NODE_ENV === "development",
          scrub:1,
          //onLeaveBack: ({ animation }) => animation.reverse(),
        },
      })
      .fromTo(el,
        { x: 15, autoAlpha: 0, delay:0.1, duration: 1, ease: "power1.inOut" },
        { x: 0, autoAlpha: 1, duration: 1, delay:0.5, ease: "power1.inOut" }
      );

      triggers.push(t);
    });

        gsap.utils.toArray(".enter-left-bigger").forEach((el) => {
      const t = gsap.timeline({
        scrollTrigger: {
          trigger: el,
           start: "top bottom+=100%",
            end: "top center",
          id: "fade-in-out-st-bigger",
          scrub:1,
          //markers: process.env.NODE_ENV === "development",
          //onLeaveBack: ({ animation }) => animation.reverse(),
        },
      })
      .fromTo(el,
        { x: -15, autoAlpha: 0,  duration: 1.5, delay:0.1 , ease: "power1.inOut"},
        { x: 0, autoAlpha: 1, duration: 1.5, delay:0.1, ease: "power1.inOut" }
      );

      triggers.push(t);
    });

    gsap.utils.toArray(".enter-right-bigger").forEach((el) => {
      const t = gsap.timeline({
        scrollTrigger: {
          trigger: el,
           start: "top bottom+=100%",
            end: "top center",
          id: "fade-in-out-reverse-st-bigger",
          //markers: process.env.NODE_ENV === "development",
          scrub:1,
          //onLeaveBack: ({ animation }) => animation.reverse(),
        },
      })
      .fromTo(el,
        { x: 15, autoAlpha: 0, delay:0.1, duration: 1, ease: "power1.inOut" },
        { x: 0, autoAlpha: 1, duration: 1.5, delay:0.1, ease: "power1.inOut" }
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