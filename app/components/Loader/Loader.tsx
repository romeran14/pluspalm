'use client';

import { useRef, useEffect, useState } from 'react';
import './styles.css';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Text from '../shared_components/Text/Text';
import Image from 'next/image';
import { useLoader } from '@/app/context/LoaderContext';


const Loader = () => {
  //@ts-expect-error dev
  const { progress, isFinishing, onExitAnimationComplete } = useLoader();
  const containerRef = useRef<HTMLDivElement>(null);
  //const fillRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLParagraphElement>(null);
    const [isVisible, setIsVisible] = useState(false);
  const [showContent, setShowContent] = useState(false);
  // Controla la animación de entrada
  useEffect(() => {
    // Al montar, hacemos que el loader aparezca suavemente
    const timer = setTimeout(() => {
        setIsVisible(true);
        setShowContent(true)
    }, 50); // Pequeño delay para asegurar que la transición ocurra
    
    return () => clearTimeout(timer);
  }, []);

    // Controla la animación de salida
  useEffect(() => {
    if (isFinishing) {
      setShowContent(false); // Primero ocultamos el contenido
    }
  }, [isFinishing]);

    // Detecta el final de las transiciones CSS
  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    // Si la transición que terminó fue la de opacidad del contenedor principal...
    if (e.propertyName === 'opacity' && isFinishing) {
      onExitAnimationComplete(); // ...avisamos al contexto para que lo desmonte
    }
    // Si la transición que terminó fue la del contenido...
    if(e.propertyName === 'opacity' && !showContent){
        setIsVisible(false); // ...comenzamos a ocultar el contenedor principal
    }
  };
    // Efecto para animar la barra y el texto según el progreso del contexto
  useGSAP(() => {
   gsap.to('.loader_fill', {
      scaleX: progress / 100,
      duration: 0.5,
      ease: 'power2.out',
    });
    gsap.to('.loader_number', {
        innerText: Math.round(progress),
        duration: 0.5,
        ease: 'power2.out',
        modifiers: {
          
            innerText: (value) => `${Math.round(value)}%`
        }
    });

  }, [progress]);
  // Efecto para bloquear/desbloquear el scroll
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    // Bloqueamos el scroll al montar el componente
    html.classList.add('no-scroll');
    body.classList.add('no-scroll');

    // Función de limpieza para asegurar que el scroll se restaure
    return () => {
      html.classList.remove('no-scroll');
      body.classList.remove('no-scroll');
    };
  }, []);



  return (
    // Es importante setear la opacidad inicial en 0 para la animación de entrada
    <div
      ref={containerRef}
      className={`loader_container ${isVisible ? 'visible' : ''}`}
      onTransitionEnd={handleTransitionEnd}
    >
      <div className={`loader_container_box  ${showContent ? 'visible' : ''}`} onTransitionEnd={handleTransitionEnd}>
        <Image
          priority
          width={1000}
          height={1000}
          quality={100}
          src="/images/expalm-logo.svg"
          alt="EcoThatch Logo"
          className="loader_logo"
        />
        <div className="loader_track">
          <div className="loader_fill"></div>
        </div>
          <Text extraClass='loader_number' ref={progressTextRef} fontSize='M' fontWeight='medium'>
              0%
            </Text>
      </div>
    </div>
  );
};

Loader.displayName = 'Loader';

export default Loader;