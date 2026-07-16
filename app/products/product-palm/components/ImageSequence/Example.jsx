import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Bottom from '@/app/components/shared_components/Bottom/Bottom';
import Text from '@/app/components/shared_components/Text/Text';
import { useViewportSize } from '@mantine/hooks';
import "./exampleStyles.css"
   const frameCount = 200;
    gsap.registerPlugin(ScrollTrigger);

    const imageSrcs = Array.from(
        { length: frameCount },
        (_, i) => `/videos/home/imageSequence/hero 2_00${i < 10 ? `00${i}` : i < 100 ? `0${i}` : i}.webp`
    );
const Example = ({ onReady }) => {
  const canvasRef = useRef(null);
  const triggerRef = useRef(null);
  const homeCardRef  = useRef(null)

  const viewportSize = useViewportSize();
  const isMobile = viewportSize.width <= 768;

  useGSAP(() => {
    if (!isMobile) return;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
 
 
    const images = [];
    const airpods = { frame: 0 };
    
    // Carga las imágenes
    // const urls = new Array(frameCount).fill().map((o, i) =>
    //   `https://www.apple.com/105/media/us/airpods-pro/2019/1299e2f5_9206_4470_b28e_08307a42f19b/anim/sequence/large/01-hero-lightpass/${(i + 1).toString().padStart(4, '0')}.jpg`
    // );

    const loadImages = () => {
      return Promise.all(
        imageSrcs.map((url, index) => {
          return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
              images[index] = img;
              resolve();
            };
            img.src = url;
          });
        })
      );
    };

    const render = () => {
      if (images[airpods.frame]) {
        //  const offsetX = (canvas.width - images[airpods.frame].width) / 2;
        //  const offsetY = (canvas.height - images[airpods.frame].height) / 2;
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(images[airpods.frame], 0,  0, canvas.width, canvas.height);
      }
    };

    // Inicia la animación una vez que todas las imágenes están cargadas
    loadImages().then(() => {
      render();
      if (onReady) onReady();

      // Animaciones de entrada
      // gsap.timeline()
      //   .fromTo(".scope_section1 .text-container",
      //     { opacity: 0, y: "-20%" },
      //     { opacity: 1, y: 0, ease: "power4.in", duration: 0.5, delay: 0.5 }
      //   )
      //   .fromTo(homeCardRef.current,
      //     { opacity: 0, x: "20%" },
      //     { opacity: 1, x: 0, ease: "power4.in", duration: 0.5 },
      //     "<"
      //   );

      // Animación principal de la secuencia de imágenes y pin
      gsap.to(airpods, {
        frame: frameCount - 1,
        snap: 'frame',
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: '+=3000', // igual que Section1
          scrub: true,
          pin: true,
          markers: false,
          anticipatePin: 1,
        },
        onUpdate: render,
      });

      // Animaciones de salida (igual que Section1)
      gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          scrub: 0.5,
          start: 'top top',
          end: '+=100', // se puede ajustar según el efecto deseado
        }
      })
        .to(" .text-container", {
          opacity: 0,
          y: "-20%",
          ease: "power2.out",
          duration: 4
        }, "<0.5")
        .to(homeCardRef.current, {
          opacity: 0,
          x: "20%",
          ease: "power2.out",
          duration: 4
        }, "<")
    });


    // Limpia ScrollTrigger al desmontar el componente
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };

  },/* {scope:triggerRef}*/);

   if (!isMobile) return null;
  return (
 

      <div ref={triggerRef} className="pin-container">
        <canvas id="image-sequence" ref={canvasRef} style={{height:"100vh", width:"100vw"}} />
              <div className="text-container example">
          <Text variant='p' fontSize='XL' color='white' extraClass='text_image_seq_example'>
            Global Leader <br className="show_mobile" /> in <br /> Synthetic<br className="show_mobile" />  Roofing
          </Text>
        </div>
        <div ref={homeCardRef} className="homepage_card blur_bg">
          <Text fontWeight='medium' fontSize='XS' color='white' style={{ marginBottom: "1rem" }}>
            EcoThatch Excellence
          </Text>
          <Text color='white'>
            A global leader in premium synthetic thatch roofing and artificial bamboo, delivering durable, authentic, and innovative solutions for exceptional architectural designs.
          </Text>
          <Bottom textColor='white' style={{ marginTop: "15px" }} bgArrowColor='white' arrowColor='black'>
            Get a free quote today
          </Bottom>
        </div>
      </div>



  );
};

export default Example;