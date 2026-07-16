"use client"
import {  useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import './styles.css';
import { useGSAP } from "@gsap/react";
import { useDebouncedValue,  useViewportSize } from '@mantine/hooks';
import SVGAnimation from './SVGAnimation';
import Text from '../shared_components/Text/Text';
import Bottom from '../shared_components/Bottom/Bottom';
import ScrollLottie from './ScrollLottie';
import { useLoader } from '@/app/context/LoaderContext';
import Link from 'next/link';

const frameCount = 200;

const Section1 = () => {

    const { registerImages, reportImageLoaded,  setAnimationReady  } = useLoader();
    const viewportSize = useViewportSize();
    const [loadedImages, setLoadedImages] = useState<HTMLImageElement[] | null>(null);
    const [debouncedViewportSize] = useDebouncedValue(viewportSize, 500)
    const isMobile = viewportSize.width <= 767;
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const scopeRef = useRef<HTMLDivElement>(null);
    const homeCardRef = useRef<HTMLDivElement>(null)
    const svgLines = useRef<unknown[]>(null)
    const svgGroup1 = useRef<unknown[]>(null)
    const svgGroup2 = useRef<unknown[]>(null) 
    const svgGroup3 = useRef<unknown[]>(null) 

    const hasRegisteredImages = useRef(false);
    const is520480View = debouncedViewportSize.width >= 480 && debouncedViewportSize.width <= 775 && debouncedViewportSize.height >= 480 && debouncedViewportSize.height <= 600;

    const imageSrcs =  useMemo( () =>{

        const baseName = !isMobile ? "imageSequence/hero 2_00" : "hero_mobile/hero_seq_00";
            
         return(Array.from(
            { length: frameCount },
            (_, i) =>  `/videos/home/${baseName}${i < 10 ? `00${i}` : i < 100 ? `0${i}` : i}.webp`))
    },[isMobile])


    useLayoutEffect(() => {

        if (!canvasRef.current || debouncedViewportSize.width === 0 || !!loadedImages) return;

        if (!hasRegisteredImages.current) {
            registerImages(imageSrcs.length);
            hasRegisteredImages.current = true; // Marcamos como registrado
        }

        const intialSetup = async () => {
            const imageAspect = debouncedViewportSize.width > 767 ? 1920/1080 : 420/900
            const imageWidth = debouncedViewportSize.width;
            const imageHeight = debouncedViewportSize.width / imageAspect;
            //@ts-expect-error development
            canvasRef.current.width = debouncedViewportSize.width;
             //@ts-expect-error development
            canvasRef.current.height = debouncedViewportSize.height;

           
            try {
                const images = await loadImagesAndDrawFirstFrame({
                     //@ts-expect-error development
                    canvas: canvasRef.current,
                    imageSrcs: imageSrcs,
                    imageWidth: imageWidth,
                    imageHeight: imageHeight,
                    onProgress: reportImageLoaded, 
                    is520480View
                });
                setLoadedImages(images);
            } catch (error) {
                console.error("Error loading images:", error);
            }
        };

        intialSetup();
    }, [loadedImages, debouncedViewportSize, imageSrcs, registerImages, reportImageLoaded]);


    useGSAP(() => {

        if (!canvasRef.current || !loadedImages || loadedImages.length < frameCount) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');

        if (!context) return;
        let targetFrame = 0;
        let frameUpdateRequested = false;


        
        
        const renderLoop = () => {
            if (!frameUpdateRequested) {
                // Si no hay nada que actualizar, no volvemos a solicitar el bucle.
                return;
            }
            frameUpdateRequested = false; // Marcamos que ya procesamos la solicitud.
            const image = loadedImages[targetFrame];
            if (image) {
                render(context, canvas, image, is520480View);
            }
        };


        const textContainer = scopeRef.current?.querySelector('.text-container');
        const scrollDown = scopeRef.current?.querySelector('.scroll_down');
        const bannerCard = homeCardRef.current;

         if (!textContainer || !scrollDown || !bannerCard) return;

        const initialAnimation = () => {
            gsap.timeline()
            .fromTo(textContainer,
                {
                    autoAlpha:0,
                    y:"-20%",
                    
                },
                {
                    autoAlpha:1,
                    y:0,
                    ease:"power1",
                    duration:0.5,
                    delay:1.25
                },
                "<"

            ).fromTo(homeCardRef.current,
                {
                    autoAlpha:0,
                    x:"20%"
                },
                {
                    autoAlpha:1,
                    x:0,
                    ease:"power1",
                    duration:0.5
                },
                "<"
            ).fromTo(scrollDown,
                {
                    autoAlpha:0,
                    y:"20%",
                    
                },
                {
                    autoAlpha:1,
                    y:0,
                    ease:"power1",
                    duration:0.5,
                    delay:0.5
                },
                "<"

            )
        } 

        const startAnimation = () => {
            /**mobil view doesnt have svgAnimation  */
            const gapForSVGAnimation = loadedImages[targetFrame].width < 1024 ? 0.95:0.7

            const mainTl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                    id: 'image-sequence',
                    trigger: '.scroll-container',
                    scrub: 2,
                    start: "clamp(top top)",
                    end: "bottom+=300% bottom",
                    pin: true,
                    markers: false,
                    onUpdate: (self) => { 
    
                        const imageSequenceProgress = Math.min(1, self.progress /  gapForSVGAnimation);

                        const nextFrame = Math.floor(imageSequenceProgress * (frameCount - 1));

                        if (targetFrame !== nextFrame) {
                            targetFrame = nextFrame;
                            if (!frameUpdateRequested) {
                                frameUpdateRequested = true;
                                gsap.ticker.add(renderLoop);
                            }
                        }
                    },
                }
            });

            // Esto crea el espacio de 10 segundos en el timeline
                mainTl.to({}, { duration: 10 }, 0);

            // matchMedia para las animaciones SVG
            const mm = gsap.matchMedia();
            mm.add("(min-width: 1024px)", () => {
                // Este código solo se ejecutará en pantallas de 1024px o más
                svgLines.current = gsap.utils.toArray(".svg_animation .svg-elem-1, .svg_animation line");
                svgGroup1.current = gsap.utils.toArray(".svg_animation .circle1, .svg_animation .circle2, .svg_animation .circle3");
                svgGroup2.current = gsap.utils.toArray(".svg_animation .svg-elem-13, .svg_animation .svg-elem-14, .svg_animation .svg-elem-15, .svg_animation .svg-elem-16, .svg_animation .svg-elem-17 ");
                svgGroup3.current = gsap.utils.toArray(".svg_animation .svg-elem-7, .svg_animation .svg-elem-8, .svg_animation .svg-elem-9, .svg_animation .svg-elem-10, .svg_animation .svg-elem-11, .svg_animation .svg-elem-12");

                // Animación de las líneas SVG
                svgLines.current.forEach((el) => {
                    const length = (el as SVGGeometryElement).getTotalLength?.() || 1000;
                    //@ts-expect-error dev
                    gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
                    //@ts-expect-error dev
                    mainTl.to(el, { strokeDashoffset: 0, duration: 2 }, 7);
                });

                // Animación de los grupos SVG
                svgGroup1.current.forEach((el) => {
                    //@ts-expect-error dev
                    gsap.set(el, { opacity: 0, y: 20 });
                    //@ts-expect-error dev
                    mainTl.to(el, { opacity: 1, y: 0, duration: 0.5 }, 8.15);
                });
                svgGroup2.current.forEach((el) => {
                    //@ts-expect-error dev
                    gsap.set(el, { opacity: 0, x: -20 });
                    //@ts-expect-error dev
                    mainTl.to(el, { opacity: 1, x: 0, duration: 0.5 }, 8.45);
                });
                svgGroup3.current.forEach((el) => {
                    //@ts-expect-error dev
                    gsap.set(el, { opacity: 0, x: -20 });
                    //@ts-expect-error dev
                    mainTl.to(el, { opacity: 1, x: 0, duration: 0.5 }, 8.75);
                });

                // No es necesario un return, ya que las animaciones se añaden al mainTl
            });
            

            // 3. NUEVO: Animación de salida de los textos y la tarjeta.
             const tl = gsap.timeline({ paused: true, scrollTrigger: {
                trigger: '.scroll-container',
                start: 'top top',
                end: 'bottom+=300% bottom',
                scrub: 0.5,
                //markers:true
            } });
            // gsap.timeline({
            //     scrollTrigger: {
            //         trigger: '.scroll-container',
            //         scrub: 0.5,
            //         start: 'top top',
            //         end: '+=300', // Mismo "end" que el timeline principal
            //         //markers:true
            //     }
            // })
            tl.to(textContainer, {
                opacity: 0, // Animación de salida, no de entrada
                y: "-20%", // Cambiamos la dirección para un efecto de salida fluido
                ease: "power2.out", // Un ease más suave para la salida
                duration:4
            }, "<0.5") // Inicia al 60% del progreso total del scrollTrigger

            .to(homeCardRef.current, {
                opacity: 0, // Animación de salida
                x: "20%",
                ease: "power2.out",
                duration:4
            }, "<")

            .to(scrollDown, {
                opacity: 0, // Animación de salida
                y: "20%",
                ease: "power2.out",
                duration:4
            }, "<");
             setAnimationReady(true)

             //limpiar matchMedia
                return () => mm.revert();
        };

        // El chequeo ahora es contra el frameCount completo, no frameCount - 1.
        if (loadedImages.length === frameCount) {
            startAnimation();
            //initialAnimation();
        }

        const handleResize = () => {
            if (canvasRef.current && context && loadedImages) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                render(context, canvasRef.current, loadedImages[targetFrame], is520480View);
            }
        }

        window.addEventListener('resize', handleResize);
        window.addEventListener('loaderExitComplete', initialAnimation)

        // Cleanup
        return () => {
             gsap.ticker.remove(renderLoop);
             window.removeEventListener('resize', handleResize);
             window.removeEventListener('loaderExitComplete', initialAnimation);
             setAnimationReady(false)
        }
    }, { dependencies: [loadedImages], scope: scopeRef });


    const {contextSafe} = useGSAP(() => {
        if (!homeCardRef.current) return;
    },{scope:homeCardRef})


    const hideCard = contextSafe( () =>{
        gsap.to(homeCardRef.current,{
            x:"100%",
            autoAlpha:0,
            duration:0.4
        })
    })


    return (
        <div className='scope_section1' ref={scopeRef} >
            <div className="scroll-container">
                <canvas ref={canvasRef} className="canvas_image_sequence1" />
                <div className="text-container">
                    <Text  variant='h2' fontSize='XL' color='white'  extraClass='text_image_seq'>
                       Global Leader{isMobile?<br/>:null } in {!isMobile?<br/>:null } Synthetic Roofing
                    </Text>
                </div>
                <div ref={homeCardRef} className="homepage_card">
                    <svg onClick={hideCard} className='close_btn' viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.9998 8.4L2.0998 13.3C1.91647 13.4833 1.68314 13.575 1.3998 13.575C1.11647 13.575 0.883138 13.4833 0.699804 13.3C0.516471 13.1167 0.424805 12.8833 0.424805 12.6C0.424805 12.3167 0.516471 12.0833 0.699804 11.9L5.5998 7L0.699804 2.1C0.516471 1.91667 0.424805 1.68334 0.424805 1.4C0.424805 1.11667 0.516471 0.883336 0.699804 0.700003C0.883138 0.516669 1.11647 0.425003 1.3998 0.425003C1.68314 0.425003 1.91647 0.516669 2.0998 0.700003L6.9998 5.6L11.8998 0.700003C12.0831 0.516669 12.3165 0.425003 12.5998 0.425003C12.8831 0.425003 13.1165 0.516669 13.2998 0.700003C13.4831 0.883336 13.5748 1.11667 13.5748 1.4C13.5748 1.68334 13.4831 1.91667 13.2998 2.1L8.3998 7L13.2998 11.9C13.4831 12.0833 13.5748 12.3167 13.5748 12.6C13.5748 12.8833 13.4831 13.1167 13.2998 13.3C13.1165 13.4833 12.8831 13.575 12.5998 13.575C12.3165 13.575 12.0831 13.4833 11.8998 13.3L6.9998 8.4Z" fill="white"/>
                    </svg>

                    <Text fontWeight='medium'  fontSize='XS' color='white' style={{marginBottom:"1rem"}} >
                       EcoThatch Excellence
                    </Text>
                    <Text color='white-opaque'>
                        A global leader in premium synthetic thatch roofing and artificial bamboo, delivering durable, authentic, and innovative solutions for exceptional architectural designs.
                    </Text>
                    <Bottom textColor='white' style={{marginTop:"15px"}} bgColor='black' bgArrowColor='white' arrowColor='black'>
                        <Link href="/contact-us" >
                            Get a free quote today
                        </Link>
                    </Bottom>

                </div>
                <div className="scroll_down">
                    <ScrollLottie/>
                </div>
                <SVGAnimation />
            </div>
          
        </div>
    );
};

export default Section1;

const loadImagesAndDrawFirstFrame = async ({
    canvas,
    imageSrcs,
    imageWidth,
    imageHeight,
    onProgress,
    is520480View
}: {
    canvas: HTMLCanvasElement;
    imageSrcs: string[];
    imageWidth: number;
    imageHeight: number;
    onProgress: () => void;
    is520480View?: boolean;
}): Promise<HTMLImageElement[]> => {
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    return new Promise<HTMLImageElement[]>((resolve, reject) => {
        const onImageLoad = (index: number, img: HTMLImageElement) => {
            if (index === 0) {
                const context = canvas.getContext('2d', { alpha: true });
                if (context) {
                    render(context, canvas, img, is520480View);
                }
            }
            loadedCount++;
            // Corrección: el total de imágenes cargadas debe ser igual a la longitud del array
            //const hasLoadedAll = 
            if (onProgress) {
                onProgress();
            }
            if (loadedCount === imageSrcs.length) {
                resolve(images);
            }
        };

        const retries: { [imgIndex: number]: number } = {};
        const maxRetries = 3;

        const onImageError = (i: number, img: HTMLImageElement) => {
            retries[i] = (retries[i] || 0) + 1;
            if (retries[i] < maxRetries) {
                console.warn(`Image ${i} failed to load. Retrying... (Attempt ${retries[i]})`);
                img.src = `${imageSrcs[i]}?r=${retries[i]}`;
            } else {
                console.error(`Image ${i} failed to load after ${maxRetries} retries.`);
                reject(new Error(`Failed to load image at index ${i}`));
            }
        };

        // Corrección: El bucle debe ir hasta el último índice (i < imageSrcs.length)
        for (let i = 0; i < imageSrcs.length; i++) {
            const img = new Image();
            img.src = imageSrcs[i];
            const scale = Math.max(canvas.width / imageWidth, canvas.height / imageHeight);
            img.width = imageWidth * scale;
            img.height = imageHeight * scale;
            img.addEventListener('load', () => onImageLoad(i, img));
            img.addEventListener('error', () => onImageError(i, img));
            images.push(img);
        }
    });
};

const render = (
    renderingContext: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    image: HTMLImageElement,
    is520480View?: boolean
) => {
    if (!renderingContext || !canvas || !image) {
        console.error('Unable to update canvas: missing parameters', renderingContext, canvas , image);
        return;
    }
    const offsetX = (canvas.width - image.width) / 2;
    const offsetY = (canvas.height - image.height) / 2;
    renderingContext.clearRect(0, 0, canvas.width, canvas.height);
    renderingContext.drawImage(image, offsetX, is520480View ? offsetY : 0, image.width, image.height);
};