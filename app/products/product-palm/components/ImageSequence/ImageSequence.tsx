"use client"
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './styles.css';
import { useGSAP } from "@gsap/react";
import { useDebouncedValue, useViewportSize } from '@mantine/hooks';
import Text from '@/app/components/shared_components/Text/Text';
import Bottom from '@/app/components/shared_components/Bottom/Bottom';
import { useRouter } from 'next/navigation';
import { useLoader } from '@/app/context/LoaderContext';


//const frameCount = 499;
const frameCount = 586;
const frameCountMobile = 599;


const ImageSequence = () => {

    const { registerImages, reportImageLoaded, setAnimationReady } = useLoader();
    const viewportSize = useViewportSize();
    const [loadedImages, setLoadedImages] = useState<HTMLImageElement[] | null>(null);
    const [isLoading, setIsLoading] = useState(false); // Estado para controlar la carga
    const imagesRef = useRef<HTMLImageElement[] | null>(null);
    // Este estado controlará la ejecución de GSAP. Solo se volverá 'true' una vez.

    const [debouncedViewportSize] = useDebouncedValue(viewportSize, 500)
    const isMobilex = debouncedViewportSize.width <= 768;
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const scopeRef = useRef<HTMLDivElement>(null);
    const imageSequence = useRef({ frame: 0 });
    const pinRef = useRef<HTMLDivElement>(null);

    const hasRegisteredImages = useRef(false);
    const router = useRouter();




    const imageSrcs = useMemo(() => {

        const is768480View = debouncedViewportSize.width >= 768 && debouncedViewportSize.width <= 769 && debouncedViewportSize.height >= 480 && debouncedViewportSize.height <= 481;
        //console.log(is768480View, debouncedViewportSize, )
        const mustUseDesktopFrames = !isMobilex || is768480View
        //const baseName = mustUseDesktopFrames ? "image_seq/section2_v1_00" : "seq_mobile/mobile 2_00";
        const baseName = mustUseDesktopFrames ? "image_seq/section2_L_00" : "seq_mobile/mobile 2_00";
        //const extension = isMobilex ? ".jpg" : ".webp";mobile 2_00599

        return (Array.from(
            { length: mustUseDesktopFrames ? frameCount : frameCountMobile },
            (_, i) => {

                i++
                return (`/images/product/product-palm/${baseName}${i < 10 ? `00${i}` : i < 100 ? `0${i}` : i}.webp`)
            }))
    }, [isMobilex, debouncedViewportSize.width])

    useLayoutEffect(() => {
        // Prevenimos la ejecución si ya está cargando, si ya se cargaron las imágenes, o si no hay canvas.
        if (isLoading || loadedImages || !canvasRef.current || !debouncedViewportSize.width || !debouncedViewportSize.height) {
            return;
        }

        if (!hasRegisteredImages.current) {
            registerImages(imageSrcs.length);
            hasRegisteredImages.current = true; // Marcamos como registrado
        }


        const intialSetup = async () => {
            setIsLoading(true); // Bloqueamos nuevas cargas

            //@ts-expect-error development
            canvasRef.current.width = debouncedViewportSize.width;
            //@ts-expect-error development
            canvasRef.current.height = debouncedViewportSize.height;

            try {
                const images = await loadImagesAndDrawFirstFrame({
                    //@ts-expect-error development
                    canvas: canvasRef.current,
                    imageSrcs: imageSrcs,
                    imageWidth: debouncedViewportSize.width,
                    imageHeight: debouncedViewportSize.height,
                    onProgress: reportImageLoaded,
                });
                imagesRef.current = images;
                setLoadedImages(images);
            } catch (error) {
                console.error("Error loading images:", error);
            } finally {
                setIsLoading(false); // Desbloqueamos al finalizar
            }
        };


        intialSetup();
    }, [debouncedViewportSize.width, imageSrcs, debouncedViewportSize.height, loadedImages, registerImages, reportImageLoaded, isLoading]); // Añade imageSrcs por si cambia



    useGSAP(() => {
        // Validaciones iniciales
        if (!canvasRef.current || !loadedImages) return;



        const canvas = canvasRef.current;
        const contextElement = canvas.getContext('2d');
        if (!contextElement) return;

        // contextElement.imageSmoothingEnabled= true
        // contextElement.imageSmoothingQuality= 'high'



        const mm = gsap.matchMedia();

        mm.add({
            // Breakpoint para pantallas grandes (desktop)
            isDesktop: "(min-width: 1024px)",
            // Breakpoint para pantallas pequeñas (mobile/tablet)
            isMobile: "(max-width: 1023px)"
        }, (context) => {

            //@ts-expect-error dev
            const { isMobile } = context.conditions;

            function updateFrame(index: number) {


                const currentImages = imagesRef.current;

                return {
                    frame: index,
                    ease: 'none',
                    //frame: (isMobile ? frameCountMobile : frameCount) - 1,
                    snap: 'frame',
                    onUpdate: function () {
                        const frameIndex = Math.round(imageSequence.current.frame);
                        // Asegura que no intentemos dibujar una imagen que aún no ha cargado.
                        if (currentImages && currentImages[frameIndex]) {
                            render(contextElement!, canvas, currentImages[frameIndex]);
                        }
                    }
                }
            }

            let tl: gsap.core.Timeline;
            // Escena 2
            if (!isMobile) {
                gsap.set(".scene1 .text_box", { zIndex: 100, autoAlpha: 0, x: -10 });
                gsap.set(".scene1 #clipRectStep1", { x: "100%" });
                gsap.set(".scene1 .arrow_step1 .circle-piece", { autoAlpha: 0 });
                gsap.set(".scene2 .text_container", { autoAlpha: 0, x: 10 });
                gsap.set(".scene2 .arrow_step2", { autoAlpha: 0 });
                gsap.set(".scene2 .arrow_step2 .circle-piece", { autoAlpha: 0 });
                // Escena 3
                gsap.set([".scene3 .header_scene3", ".scene3 .marker_label3 p", ".scene3 .marker_label3 img", ".scene3 .arrow_step3", ".scene3 .arrow_step4", ".scene3 .animation_container p,.scene3 .animation_container img "], { autoAlpha: 0 });
                gsap.set(".scene3 .header_scene3", { y: -10 });
                gsap.set(".scene3 .marker_label3 p, .scene3 .marker_label3 img", { x: -10 });

                //gsap.set(".scene3 .arrow_step3", { x: -10 });
                //gsap.set(".scene3 .animation_container", { x: "50%" });
                gsap.set(".scene3 .animation_container p, .scene3 .animation_container img", { x: 10 });
                gsap.set(".scene3 .arrow_step3 .circle-piece", { autoAlpha: 0 });
                gsap.set(".scene3 .arrow_step4 .circle-piece", { autoAlpha: 0 });
                // Escena 4
                gsap.set(".scene4", { autoAlpha: 0 });
                gsap.set(".scene4 .superio_box .header_scene4", { y: -10 });
                gsap.set(".scene4 .inferior_box", { y: 10 });

                // arrow_step2 (ahora derecha a izquierda): El rect empieza fuera a la derecha.
                gsap.set("#clipRectStep2", { x: "-100%", width: "100%" });
                // arrow_step3 (ahora izquierda a derecha): El rect empieza con ancho cero.
                gsap.set("#clipRectStep3", { /*width: "0%",*/ x: "100%" });
                // arrow_step4 (ahora derecha a izquierda): El rect empieza fuera a la derecha.
                gsap.set("#clipRectStep4", { x: "-100%", width: "100%" });

                // --- 2. Lógica de la animación principal ---
                tl = gsap.timeline({
                    id: "timeline-image-seq",
                    scrollTrigger: {
                        trigger: pinRef.current,
                        start: "clamp(top, top)",
                        end: "+=15000",
                        scrub: 1,
                        pin: true,
                        pinType: "transform",
                        id: "image-sequence-scroll", // ID único para el ScrollTrigger
                        //markers:true
                    }
                });

                tl.to({ defaults: { ease: "none" }, }, { duration: 0.015 })
                    .to(".scene1 .text_box", { autoAlpha: 1, x: 0, ease: 'none', duration: 0.05 })
                    .to(".scene1 .circle-piece", { autoAlpha: 1, ease: 'none', duration: 0.01 })
                    .to(".scene1 #clipRectStep1", {
                        //width: "100%",
                        x: 0,
                        duration: 0.125,
                        ease: "none",
                    }, "<")
                    .to(imageSequence.current, { ...updateFrame(150), duration: 0.325, delay: 0.02 }, ">")
                    .to(".scene1 .text_box", {
                        autoAlpha: 0,
                        x: -20,
                        duration: 0.025,
                        ease: "none",
                        zIndex: 0,
                    }, "<10%")
                    .to(".scene1 #clipRectStep1", {
                        //width: "100%",
                        x: "-100%",
                        duration: 0.05,
                        ease: "none",
                        delay: 0.025
                    }, '<')
                    .to(".scene1 .circle-piece", { autoAlpha: 0, ease: 'none', duration: 0.005 }, "<50%")
                    .to(".scene2 .arrow_step2", {
                        autoAlpha: 1,
                        duration: 0.025,
                        delay: 0.1,
                        ease: "none",
                        //x: 0,
                    }, ">")
                    .to(".scene2 .arrow_step2 .circle-piece", {
                        duration: 0.01,
                        autoAlpha: 1,
                        ease: "none",
                    }, '<80%')
                    .to("#clipRectStep2", {
                        x: "0%",
                        duration: 0.05,
                        ease: "none",
                    }, '<40%')

                    .to(".scene2 .text_container", {
                        autoAlpha: 1,
                        duration: 0.05,
                        x: 0,
                        ease: "none",
                    })
                    .to(imageSequence.current, { ...updateFrame(frameCount), duration: 1, delay: 0.01 })
                    .to(".scene2", {
                        autoAlpha: 0,
                        duration: 0.015,
                        ease: "none",
                        delay: 0.05
                    }, '<')
                    .add("sequenceToTheEnd")
                    //.to(imageSequence.current, updateFrame(frameCount))
                    .to(".scene3 .header_scene3", {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.085,
                        ease: "none",
                        delay: 0.1
                    }, '<')
                    .to(".scene3 .arrow_step3", {
                        autoAlpha: 1,
                        duration: 0.02,
                        ease: "none",
                    }, '<')
                    .to(".scene3 .arrow_step3 .circle-piece", {
                        duration: 0.01,
                        autoAlpha: 1,
                        ease: "none",
                    }, '<10%')
                    .to("#clipRectStep3", {
                        x: "0%", // Anima el ancho para revelar la línea desde la izquierda
                        duration: 0.15,
                        ease: "none"
                    }, "<10%") // Inicia al mismo tiempo que aparece .arrow_step3

                    .to(".scene3 .marker_label3 p, .scene3 .marker_label3 img", {
                        autoAlpha: 1,
                        x: 0,
                        duration: 0.05,
                        ease: "none"
                    }, '<10%')
                    .add("beforeMarkerLabelExit", "<")
                    .to(".scene3 .marker_label3", {
                        autoAlpha: 0,
                        duration: 0.04,
                        ease: "none",
                        delay: 0.5
                    }, '>')
                    /**DEBE ENTRAR ANTES */
                    .to(".scene3 .arrow_step4", {
                        autoAlpha: 1,
                        duration: 0.05,
                        ease: "none",
                        delay: 0.2
                    }, "beforeMarkerLabelExit")
                    .to("#clipRectStep4", {
                        x: "0%", // Mueve el rectángulo de 100% a 0% para revelar la línea desde la derecha
                        duration: 0.15,
                        ease: "none"
                    }, "<") // Inicia al mismo tiempo que aparece .arrow_step4
                    .to(".scene3 .arrow_step4 .circle-piece", {
                        duration: 0.01,
                        autoAlpha: 1,
                        ease: "none",
                    }, '<40%')
                    .to(".scene3 .animation_container p, .scene3 .animation_container img", {
                        autoAlpha: 1,
                        duration: 0.05,
                        x: 0,
                        ease: "none"
                    }, '<')
                    .to(".scene3", {
                        autoAlpha: 0,
                        duration: 0.03,
                        ease: "none",
                        delay: 0.4
                    }, '>')
                    .to(".scene4", {
                        autoAlpha: 1,
                        duration: 0.1,
                        ease: "none",
                        delay: 0.01
                    }, "sequenceToTheEnd")
                    .to(".scene4 .superio_box .header_scene4", {
                        y: 0,
                        duration: 0.1,
                        ease: "none",
                        zIndex: 101
                    }, "<")
                    .to(".scene4 .inferior_box", {
                        y: 0,
                        duration: 0.01,
                        ease: "none"
                    }, "<")
                    .to({ ease: "none" }, { duration: 0.06 });

            } else {
                gsap.set(".scene1", { autoAlpha: 0, x: -20 });
                gsap.set(".scene1 .text_box", { zIndex: 100 });
                gsap.set(".scene2 .text_container", { autoAlpha: 0 });


                // Escena 3
                gsap.set([".scene3 .header_scene3", ".scene3 .marker_label3", ".scene3 .animation_container"], { autoAlpha: 0 });
                gsap.set(".scene3 .header_scene3", { y: "-50%" });
                gsap.set(".scene3 .marker_label3", { x: "-100%" });
                gsap.set(".scene3 .animation_container", { x: "100%" });

                // Escena 4
                gsap.set(".scene4", { autoAlpha: 0 });
                gsap.set(".scene4 .superio_box .header_scene4, .scene4 .superio_box .yellow_btn_scene4", { y: "-50%" });
                gsap.set(".scene4 .inferior_box", { y: "50%" });


                // --- 2. Lógica de la animación principal ---
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: pinRef.current,
                        start: "top top",
                        end: "+=7500",
                        scrub: 1.2,
                        pin: true,
                        pinType: "transform",
                        id: "image-sequence-scroll", // ID único para el ScrollTrigger
                    }
                });

                tl.to({}, { duration: 0.001 })
                    .to(".scene1", {
                        autoAlpha: 1,
                        x: 0,
                        duration: 0.15,
                        delay: 0.025,
                        ease: "none",
                    }, "<")
                    .to(imageSequence.current, { ...updateFrame(55), duration: 0.25, delay: 0.05 })
                    .to(".scene1", {
                        autoAlpha: 0,
                        x: "-100%",
                        duration: 0.1,
                        ease: "none",
                        delay: 0.075
                    }, "<")
                    .to(".scene2 .text_container", {
                        autoAlpha: 1,
                        duration: 0.1,
                        delay: 0.025,
                        ease: "none",
                    }, '<50%')
                    .to(imageSequence.current, { ...updateFrame(frameCountMobile), duration: 1, delay: 0.01 })
                    .to(".scene2 .text_container", {
                        autoAlpha: 0,
                        duration: 0.04,
                        ease: "none",
                        delay: 0,
                    }, "<10%")
                    .to(".scene3 .header_scene3", {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.1,
                        ease: "none",
                    }, '<20%')
                    .to(".scene3 .marker_label3", {
                        autoAlpha: 1,
                        x: 0,
                        duration: 0.125,
                        ease: "none",
                    }, "<")
                    .to(".scene3 .marker_label3", {
                        autoAlpha: 0,
                        x: "-100%",
                        duration: 0.05,
                        ease: "none",
                        delay: 0.2,
                    }, ">")

                    .to(".scene3 .animation_container", {
                        autoAlpha: 1,
                        duration: 0.075,
                        x: 0,
                        ease: "none",
                    }, '<')
                    .to(".scene3", {
                        autoAlpha: 0,
                        duration: 0.05,
                        ease: "none",
                        delay: 0.4,
                    }, '>')
                    .to(".scene4", {
                        autoAlpha: 1,
                        duration: 0.075,
                        ease: "none",
                        delay: 0.05,
                    }, "<50%")
                    .to(".scene4 .superio_box .header_scene4", {
                        y: 0,
                        duration: 0.075,
                        ease: "none",
                        zIndex: 101,
                    }, "<")
                    .to(".scene4 .inferior_box", {
                        y: 0,
                        duration: 0.075,
                        ease: "none",
                    }, "<")
                    .to({}, { duration: 0.05 });
            }


            // --- 3. Función de limpieza para este contexto ---
            // Se ejecuta cuando el breakpoint deja de coincidir o el componente se desmonta.
            return () => {
                tl?.kill();

                imagesRef.current = null;
                // Limpiar canvas
                if (canvasRef.current) {
                    const ctx = canvasRef.current.getContext('2d');
                    if (ctx) {
                        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
                    }
                    canvasRef.current.width = 1;
                    canvasRef.current.height = 1;
                }

                // Limpiar GSAP
                gsap.killTweensOf(imageSequence.current);
            };

        });

        const handleResize = () => {
            if (canvasRef.current && contextElement && imagesRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                render(contextElement, canvasRef.current, imagesRef.current[imageSequence.current.frame]);
            }
        }

        window.addEventListener('resize', handleResize);

        setAnimationReady(true)
        // Función de limpieza principal para el hook useGSAP
        // revierte todas las animaciones creadas dentro del matchMedia.
        return () => {
            setAnimationReady(false);
            window.removeEventListener('resize', handleResize)
            mm.revert()
        }

    }, { dependencies: [loadedImages], scope: scopeRef });



    return (
        <section ref={scopeRef} className='scope_image_sequence'>
            <div ref={pinRef} className="image-sequence-pin" >
                <canvas
                    ref={canvasRef}
                    className="canvas_image_sequence"
                />
                <div className="scene1">
                    <div className="text_box">
                        <Text color='white' fontSize='L'>Every Fiber Designed<br className='hide_mobile' /> for Perfection.</Text>
                        <div className="under_text">

                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img loading="lazy" src={isMobilex ? "/images/product/product-palm/step_1_mobile.png" : "/images/product/product-palm/step_1.png"} alt="step 1" />

                            <Text extraClass='black_text' fontSize='S'>Hyper-realistic textures that mimic nature without compromise.</Text>
                        </div>
                        <Bottom onClick={() => router.push('/about-us', { scroll: false })} extraClass='step1_bottom' textColor='white' bgArrowColor='yellow' arrowColor='white' bgColor='black' color='white' fontWeight="light">Learn more about us</Bottom>
                    </div>
                    <svg className='arrow_step1' viewBox="0 0 499 508" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <clipPath id="clipPathStep1">
                                <rect id="clipRectStep1" x="0" y="0" width="100%" height="100%" />
                            </clipPath>
                        </defs>
                        <mask className='circle-piece' id="path-1-inside-1_223_1056" fill="white">
                            <path className='circle-piece' d="M461.357 198.66C462.361 192.942 462.06 187.071 460.475 181.486C458.89 175.901 456.063 170.747 452.205 166.409C448.348 162.071 443.559 158.661 438.197 156.434C432.836 154.208 427.04 153.223 421.244 153.552C415.448 153.882 409.801 155.517 404.726 158.337C399.652 161.157 395.28 165.087 391.939 169.835C388.598 174.582 386.373 180.024 385.431 185.753C384.49 191.481 384.856 197.349 386.502 202.916L387.876 202.509C386.291 197.149 385.939 191.5 386.846 185.985C387.752 180.47 389.894 175.231 393.111 170.66C396.328 166.089 400.537 162.305 405.423 159.59C410.308 156.875 415.745 155.3 421.325 154.983C426.906 154.666 432.485 155.614 437.648 157.758C442.81 159.901 447.42 163.184 451.134 167.361C454.849 171.538 457.57 176.501 459.096 181.878C460.622 187.255 460.912 192.907 459.945 198.412L461.357 198.66Z" />
                        </mask>
                        <path className='circle-piece' d="M461.357 198.66C462.361 192.942 462.06 187.071 460.475 181.486C458.89 175.901 456.063 170.747 452.205 166.409C448.348 162.071 443.559 158.661 438.197 156.434C432.836 154.208 427.04 153.223 421.244 153.552C415.448 153.882 409.801 155.517 404.726 158.337C399.652 161.157 395.28 165.087 391.939 169.835C388.598 174.582 386.373 180.024 385.431 185.753C384.49 191.481 384.856 197.349 386.502 202.916L387.876 202.509C386.291 197.149 385.939 191.5 386.846 185.985C387.752 180.47 389.894 175.231 393.111 170.66C396.328 166.089 400.537 162.305 405.423 159.59C410.308 156.875 415.745 155.3 421.325 154.983C426.906 154.666 432.485 155.614 437.648 157.758C442.81 159.901 447.42 163.184 451.134 167.361C454.849 171.538 457.57 176.501 459.096 181.878C460.622 187.255 460.912 192.907 459.945 198.412L461.357 198.66Z" stroke="#FDEED9" strokeWidth="4" mask="url(#path-1-inside-1_223_1056)" />
                        <mask className='circle-piece' id="path-2-inside-2_223_1056" fill="white">
                            <path className='circle-piece' d="M456.992 210.877C453.804 216.545 449.232 221.313 443.703 224.737C438.174 228.161 431.868 230.129 425.373 230.457C418.878 230.785 412.406 229.463 406.56 226.614C400.714 223.765 395.685 219.482 391.941 214.165L393.113 213.34C396.717 218.459 401.56 222.583 407.188 225.326C412.816 228.069 419.048 229.342 425.301 229.026C431.554 228.709 437.626 226.815 442.949 223.518C448.272 220.222 452.674 215.631 455.743 210.174L456.992 210.877Z" />
                        </mask>
                        <path className='circle-piece' d="M456.992 210.877C453.804 216.545 449.232 221.313 443.703 224.737C438.174 228.161 431.868 230.129 425.373 230.457C418.878 230.785 412.406 229.463 406.56 226.614C400.714 223.765 395.685 219.482 391.941 214.165L393.113 213.34C396.717 218.459 401.56 222.583 407.188 225.326C412.816 228.069 419.048 229.342 425.301 229.026C431.554 228.709 437.626 226.815 442.949 223.518C448.272 220.222 452.674 215.631 455.743 210.174L456.992 210.877Z" stroke="#FDEED9" strokeWidth="4" mask="url(#path-2-inside-2_223_1056)" />
                        <circle className='circle-piece' cx="7.22023" cy="7.22023" r="7.22023" transform="matrix(0.7337 0.679474 0.679474 -0.7337 413.226 192.39)" fill="#FDEED9" />
                        <path className='circle-piece' d="M437.888 174.583C435.401 172.517 432.505 171.001 429.389 170.136L429.157 170.975C432.153 171.806 434.94 173.264 437.332 175.252L437.888 174.583Z" fill="#FDEED9" />
                        <path className='circle-piece' d="M402.833 181.923C401.384 184.814 400.565 187.978 400.43 191.209L401.299 191.245C401.429 188.138 402.217 185.093 403.611 182.313L402.833 181.923Z" fill="#FDEED9" />
                        <path className='circle-piece' d="M410.505 211.134C413.186 212.939 416.221 214.155 419.407 214.702L419.554 213.845C416.489 213.319 413.57 212.149 410.99 210.412L410.505 211.134Z" fill="#FDEED9" />
                        <path className='circle-piece' d="M442.299 204.848C444.092 202.158 445.294 199.118 445.826 195.929L444.968 195.786C444.456 198.854 443.3 201.778 441.575 204.366L442.299 204.848Z" fill="#FDEED9" />
                        <g clipPath="url(#clipPathStep1)">
                            <path d="M422.578 192.658L200.063 304.964C199.365 305.316 198.593 305.5 197.811 305.5L21.0006 305.5" stroke="#FDEED9" strokeWidth="2" strokeDasharray="8 8" />

                        </g>
                    </svg>
                </div>
                <div className="scene2">
                    <svg className='arrow_step2' viewBox="0 0 436 443" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <clipPath id="clipPathStep2">
                                <rect id="clipRectStep2" x="0" y="0" width="100%" height="100%" />
                            </clipPath>
                        </defs>
                        <mask id="path-1-inside-1_223_1611" className='circle-piece' fill="white">
                            <path className='circle-piece' d="M37.3055 180.66C36.3011 174.943 36.6025 169.072 38.1872 163.487C39.7719 157.902 42.5989 152.747 46.4567 148.409C50.3146 144.071 55.1034 140.661 60.465 138.434C65.8266 136.208 71.6221 135.223 77.4183 135.552C83.2144 135.882 88.861 137.518 93.9357 140.337C99.0104 143.157 103.382 147.087 106.723 151.835C110.065 156.583 112.289 162.024 113.231 167.753C114.172 173.481 113.806 179.349 112.16 184.916L110.786 184.51C112.371 179.149 112.723 173.501 111.817 167.985C110.91 162.47 108.768 157.231 105.551 152.66C102.334 148.089 98.1254 144.305 93.2396 141.59C88.3537 138.875 82.9173 137.3 77.3369 136.983C71.7565 136.666 66.1766 137.615 61.0146 139.758C55.8526 141.902 51.242 145.184 47.5277 149.361C43.8135 153.538 41.0917 158.501 39.566 163.878C38.0402 169.255 37.75 174.907 38.7171 180.413L37.3055 180.66Z" />
                        </mask>
                        <path className='circle-piece' d="M37.3055 180.66C36.3011 174.943 36.6025 169.072 38.1872 163.487C39.7719 157.902 42.5989 152.747 46.4567 148.409C50.3146 144.071 55.1034 140.661 60.465 138.434C65.8266 136.208 71.6221 135.223 77.4183 135.552C83.2144 135.882 88.861 137.518 93.9357 140.337C99.0104 143.157 103.382 147.087 106.723 151.835C110.065 156.583 112.289 162.024 113.231 167.753C114.172 173.481 113.806 179.349 112.16 184.916L110.786 184.51C112.371 179.149 112.723 173.501 111.817 167.985C110.91 162.47 108.768 157.231 105.551 152.66C102.334 148.089 98.1254 144.305 93.2396 141.59C88.3537 138.875 82.9173 137.3 77.3369 136.983C71.7565 136.666 66.1766 137.615 61.0146 139.758C55.8526 141.902 51.242 145.184 47.5277 149.361C43.8135 153.538 41.0917 158.501 39.566 163.878C38.0402 169.255 37.75 174.907 38.7171 180.413L37.3055 180.66Z" stroke="#FDEED9" strokeWidth="4" mask="url(#path-1-inside-1_223_1611)" />
                        <mask className='circle-piece' id="path-2-inside-2_223_1611" fill="white">
                            <path className='circle-piece' d="M41.6698 192.877C44.858 198.545 49.4298 203.313 54.9588 206.737C60.4877 210.161 66.7937 212.129 73.2887 212.457C79.7837 212.785 86.256 211.463 92.102 208.615C97.948 205.766 102.977 201.483 106.721 196.165L105.549 195.34C101.945 200.46 97.1026 204.583 91.4741 207.326C85.8457 210.069 79.6143 211.342 73.361 211.026C67.1078 210.71 61.0365 208.815 55.7133 205.519C50.3901 202.222 45.9885 197.631 42.919 192.174L41.6698 192.877Z" />
                        </mask>
                        <path className='circle-piece' d="M41.6698 192.877C44.858 198.545 49.4298 203.313 54.9588 206.737C60.4877 210.161 66.7937 212.129 73.2887 212.457C79.7837 212.785 86.256 211.463 92.102 208.615C97.948 205.766 102.977 201.483 106.721 196.165L105.549 195.34C101.945 200.46 97.1026 204.583 91.4741 207.326C85.8457 210.069 79.6143 211.342 73.361 211.026C67.1078 210.71 61.0365 208.815 55.7133 205.519C50.3901 202.222 45.9885 197.631 42.919 192.174L41.6698 192.877Z" stroke="#FDEED9" strokeWidth="4" mask="url(#path-2-inside-2_223_1611)" />
                        <circle className='circle-piece' cx="75.2321" cy="173.998" r="7.22023" transform="rotate(137.197 75.2321 173.998)" fill="#FDEED9" />
                        <path className='circle-piece' d="M60.7736 156.583C63.2601 154.517 66.1566 153.001 69.2719 152.136L69.5046 152.975C66.5078 153.807 63.7215 155.265 61.3296 157.252L60.7736 156.583Z" fill="#FDEED9" />
                        <path className='circle-piece' d="M95.8282 163.923C97.2768 166.814 98.0959 169.978 98.2315 173.209L97.3623 173.245C97.2319 170.138 96.444 167.093 95.0505 164.313L95.8282 163.923Z" fill="#FDEED9" />
                        <path className='circle-piece' d="M88.1566 193.134C85.4747 194.939 82.4403 196.156 79.2538 196.702L79.1067 195.845C82.172 195.319 85.0909 194.149 87.6708 192.412L88.1566 193.134Z" fill="#FDEED9" />
                        <path className='circle-piece' d="M56.3622 186.848C54.5691 184.158 53.3669 181.118 52.835 177.929L53.693 177.786C54.2047 180.854 55.3612 183.778 57.0861 186.366L56.3622 186.848Z" fill="#FDEED9" />
                        <g clipPath="url(#clipPathStep2)">
                            <path d="M76.0842 174.658L242.585 252.843C243.25 253.155 243.976 253.317 244.71 253.317L419.362 253.317" stroke="#FDEED9" strokeWidth="2" strokeDasharray="8 8" />
                        </g>
                    </svg>
                    <div className="text_container">
                        <Text extraClass='the_most_realistic' color='white' fontSize='L'>
                            The most realistic synthetic roofing, blending seamlessly with nature.
                        </Text>
                    </div>
                </div>
                <div className="scene3">
                    <Text color='white' extraClass='header_scene3' fontSize='L'>Engineered to withstand nature’s<br className='hide_mobile' /> harshest conditions with ease.</Text>
                    <div className="marker_label3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img loading="lazy" src={isMobilex ? "/images/product/product-palm/step_2_mobile.png" : "/images/product/product-palm/step_2.png"} alt="step 2" />
                        <Text color='white' fontSize='S'>Fire Resistant</Text>
                        <svg className='arrow_step3' viewBox="0 0 325 252" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <clipPath id="clipPathStep3">
                                    <rect id="clipRectStep3" x="0" y="0" width="100%" height="100%" />
                                </clipPath>
                            </defs>
                            <mask className='circle-piece' id="path-1-inside-1_223_1877" fill="white">
                                <path className='circle-piece' d="M295.648 164.111C299.375 161.857 302.543 158.789 304.917 155.137C307.29 151.485 308.808 147.343 309.355 143.022C309.902 138.701 309.465 134.312 308.077 130.184C306.689 126.056 304.385 122.294 301.338 119.182C298.291 116.07 294.58 113.686 290.482 112.211C286.384 110.735 282.006 110.205 277.674 110.66C273.342 111.115 269.169 112.544 265.468 114.839C261.766 117.135 258.631 120.237 256.298 123.915L257.206 124.491C259.453 120.95 262.471 117.963 266.034 115.753C269.598 113.543 273.616 112.167 277.786 111.729C281.957 111.291 286.172 111.801 290.118 113.222C294.063 114.643 297.636 116.938 300.57 119.934C303.503 122.931 305.721 126.552 307.058 130.527C308.394 134.501 308.815 138.727 308.288 142.887C307.761 147.047 306.301 151.035 304.015 154.551C301.73 158.067 298.679 161.021 295.091 163.191L295.648 164.111Z" />
                            </mask>
                            <path className='circle-piece' d="M295.648 164.111C299.375 161.857 302.543 158.789 304.917 155.137C307.29 151.485 308.808 147.343 309.355 143.022C309.902 138.701 309.465 134.312 308.077 130.184C306.689 126.056 304.385 122.294 301.338 119.182C298.291 116.07 294.58 113.686 290.482 112.211C286.384 110.735 282.006 110.205 277.674 110.66C273.342 111.115 269.169 112.544 265.468 114.839C261.766 117.135 258.631 120.237 256.298 123.915L257.206 124.491C259.453 120.95 262.471 117.963 266.034 115.753C269.598 113.543 273.616 112.167 277.786 111.729C281.957 111.291 286.172 111.801 290.118 113.222C294.063 114.643 297.636 116.938 300.57 119.934C303.503 122.931 305.721 126.552 307.058 130.527C308.394 134.501 308.815 138.727 308.288 142.887C307.761 147.047 306.301 151.035 304.015 154.551C301.73 158.067 298.679 161.021 295.091 163.191L295.648 164.111Z" stroke="#FDEED9" strokeWidth="4" mask="url(#path-1-inside-1_223_1877)" />
                            <mask className='circle-piece' id="path-2-inside-2_223_1877" fill="white">
                                <path className='circle-piece' d="M286.591 167.674C281.815 168.67 276.864 168.44 272.201 167.006C267.537 165.572 263.313 162.98 259.922 159.472C256.53 155.964 254.083 151.655 252.807 146.945C251.532 142.236 251.47 137.28 252.627 132.54L253.671 132.795C252.557 137.359 252.617 142.13 253.845 146.664C255.073 151.198 257.43 155.347 260.695 158.725C263.96 162.102 268.027 164.598 272.517 165.978C277.007 167.359 281.773 167.58 286.372 166.621L286.591 167.674Z" />
                            </mask>
                            <path className='circle-piece' d="M286.591 167.674C281.815 168.67 276.864 168.44 272.201 167.006C267.537 165.572 263.313 162.98 259.922 159.472C256.53 155.964 254.083 151.655 252.807 146.945C251.532 142.236 251.47 137.28 252.627 132.54L253.671 132.795C252.557 137.359 252.617 142.13 253.845 146.664C255.073 151.198 257.43 155.347 260.695 158.725C263.96 162.102 268.027 164.598 272.517 165.978C277.007 167.359 281.773 167.58 286.372 166.621L286.591 167.674Z" stroke="#FDEED9" strokeWidth="4" mask="url(#path-2-inside-2_223_1877)" />
                            <circle className='circle-piece' cx="5.41699" cy="5.41699" r="5.41699" transform="matrix(-0.0290679 0.999577 0.999577 0.0290679 275.436 133.82)" fill="#FDEED9" />
                            <path className='circle-piece' d="M297.669 138.966C297.61 136.542 297.037 134.157 295.988 131.97L295.399 132.252C296.408 134.356 296.96 136.65 297.017 138.982L297.669 138.966Z" fill="#FDEED9" />
                            <path className='circle-piece' d="M276.22 122.782C273.872 123.39 271.68 124.489 269.788 126.007L270.196 126.516C272.016 125.056 274.125 123.998 276.384 123.413L276.22 122.782Z" fill="#FDEED9" />
                            <path className='circle-piece' d="M263.502 141.534C263.805 143.94 264.615 146.255 265.879 148.325L266.436 147.985C265.221 145.994 264.441 143.767 264.149 141.452L263.502 141.534Z" fill="#FDEED9" />
                            <path className='circle-piece' d="M282.746 156.397C285.151 156.082 287.462 155.261 289.526 153.987L289.184 153.432C287.198 154.657 284.975 155.447 282.661 155.75L282.746 156.397Z" fill="#FDEED9" />
                            <g clipPath="url(#clipPathStep3)">
                                <path d="M279.9 139.237L169.425 110.974C169.02 110.87 168.604 110.818 168.186 110.818L3.81573 110.818" stroke="#FDEED9" strokeWidth="2" strokeDasharray="8 8" />
                            </g>
                        </svg>

                    </div>
                    <div className="marker_label4">
                        <svg className='arrow_step4' viewBox="0 0 273 204" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <clipPath id="clipPathStep4">
                                    {/* Le damos otro ID único a este rectángulo */}
                                    <rect id="clipRectStep4" x="0" y="0" width="100%" height="100%" />
                                </clipPath>
                            </defs>
                            <mask className='circle-piece' id="path-1-inside-1_223_2010" fill="white">
                                <path className='circle-piece' d="M28.1343 140.156C24.4076 137.901 21.239 134.833 18.8654 131.181C16.4918 127.529 14.9746 123.388 14.4274 119.067C13.8801 114.746 14.3169 110.357 15.7052 106.229C17.0935 102.1 19.3972 98.3391 22.4441 95.2267C25.491 92.1142 29.2022 89.731 33.3002 88.2552C37.3981 86.7795 41.7767 86.2493 46.1084 86.7045C50.4401 87.1597 54.6128 88.5885 58.3144 90.8838C62.0161 93.1792 65.1508 96.2819 67.4842 99.9597L66.5762 100.536C64.3297 96.9948 61.3117 94.0076 57.7478 91.7977C54.1839 89.5877 50.1665 88.2122 45.996 87.7739C41.8255 87.3357 37.6099 87.846 33.6645 89.2669C29.7191 90.6877 26.146 92.9823 23.2125 95.9789C20.279 98.9755 18.061 102.597 16.7244 106.571C15.3878 110.546 14.9672 114.772 15.4941 118.932C16.021 123.092 17.4817 127.079 19.767 130.595C22.0522 134.111 25.1029 137.065 28.6909 139.236L28.1343 140.156Z" />
                            </mask>
                            <path className='circle-piece' d="M28.1343 140.156C24.4076 137.901 21.239 134.833 18.8654 131.181C16.4918 127.529 14.9746 123.388 14.4274 119.067C13.8801 114.746 14.3169 110.357 15.7052 106.229C17.0935 102.1 19.3972 98.3391 22.4441 95.2267C25.491 92.1142 29.2022 89.731 33.3002 88.2552C37.3981 86.7795 41.7767 86.2493 46.1084 86.7045C50.4401 87.1597 54.6128 88.5885 58.3144 90.8838C62.0161 93.1792 65.1508 96.2819 67.4842 99.9597L66.5762 100.536C64.3297 96.9948 61.3117 94.0076 57.7478 91.7977C54.1839 89.5877 50.1665 88.2122 45.996 87.7739C41.8255 87.3357 37.6099 87.846 33.6645 89.2669C29.7191 90.6877 26.146 92.9823 23.2125 95.9789C20.279 98.9755 18.061 102.597 16.7244 106.571C15.3878 110.546 14.9672 114.772 15.4941 118.932C16.021 123.092 17.4817 127.079 19.767 130.595C22.0522 134.111 25.1029 137.065 28.6909 139.236L28.1343 140.156Z" stroke="#FDEED9" strokeWidth="4" mask="url(#path-1-inside-1_223_2010)" />
                            <mask className='circle-piece' id="path-2-inside-2_223_2010" fill="white">
                                <path className='circle-piece' d="M37.1911 143.719C41.9674 144.715 46.9182 144.485 51.5817 143.051C56.2452 141.617 60.4695 139.025 63.8607 135.517C67.2518 132.009 69.6993 127.699 70.9749 122.99C72.2505 118.28 72.3127 113.325 71.1556 108.585L70.111 108.84C71.225 113.403 71.1652 118.175 69.9371 122.709C68.709 127.243 66.3525 131.392 63.0876 134.769C59.8227 138.147 55.7556 140.642 51.2656 142.023C46.7757 143.404 42.0091 143.625 37.4106 142.666L37.1911 143.719Z" />
                            </mask>
                            <path className='circle-piece' d="M37.1911 143.719C41.9674 144.715 46.9182 144.485 51.5817 143.051C56.2452 141.617 60.4695 139.025 63.8607 135.517C67.2518 132.009 69.6993 127.699 70.9749 122.99C72.2505 118.28 72.3127 113.325 71.1556 108.585L70.111 108.84C71.225 113.403 71.1652 118.175 69.9371 122.709C68.709 127.243 66.3525 131.392 63.0876 134.769C59.8227 138.147 55.7556 140.642 51.2656 142.023C46.7757 143.404 42.0091 143.625 37.4106 142.666L37.1911 143.719Z" stroke="#FDEED9" strokeWidth="4" mask="url(#path-2-inside-2_223_2010)" />
                            <circle cx="43.0894" cy="115.436" className='circle-piece' r="5.41699" transform="rotate(88.3343 43.0894 115.436)" fill="#FDEED9" />
                            <path className='circle-piece' d="M26.1129 115.011C26.1725 112.586 26.7456 110.201 27.7946 108.014L28.383 108.296C27.374 110.4 26.8226 112.694 26.7653 115.027L26.1129 115.011Z" fill="#FDEED9" />
                            <path className='circle-piece' d="M47.5618 98.8261C49.91 99.4342 52.1025 100.533 53.9947 102.051L53.5863 102.56C51.7661 101.1 49.657 100.043 47.3982 99.4579L47.5618 98.8261Z" fill="#FDEED9" />
                            <path className='circle-piece' d="M60.2806 117.578C59.9772 119.985 59.1668 122.299 57.9029 124.37L57.3459 124.03C58.5617 122.038 59.3412 119.811 59.6331 117.496L60.2806 117.578Z" fill="#FDEED9" />
                            <path className='circle-piece' d="M41.0367 132.441C38.6315 132.126 36.3204 131.305 34.256 130.032L34.5986 129.476C36.5845 130.701 38.8077 131.491 41.1214 131.794L41.0367 132.441Z" fill="#FDEED9" />
                            <g clipPath="url(#clipPathStep4)">
                                <path d="M43.8818 115.281L154.357 87.0178C154.762 86.9142 155.178 86.8618 155.596 86.8618L269.346 86.8618" stroke="#FDEED9" strokeWidth="2" strokeDasharray="8 8" />
                            </g>
                        </svg>
                        <div className="animation_container">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/product/product-palm/step_3.png" alt="step 3" />
                            <Text extraClass='heavy_wind' color='white' fontSize='S'>Heavy wind and water resistant</Text>
                        </div>


                    </div>
                </div>
                <div className="scene4">
                    <div className="superio_box">
                        <Text color='white' extraClass='header_scene4' fontSize='L'>Sustainably sourced, helping<br className='hide_mobile' />  reduce environmental impact.</Text>
                        <Text fontSize='XXS' extraClass='text_box_scene4' color='white-opaque'>Our thatched roofing are crafted with sustainably sourced materials,<br className='hide_mobile' /> minimizing environmental impact. By choosing our eco-friendly designs, you<br className='hide_mobile' /> support responsible construction and the preservation of natural ecosystems.</Text>
                        <Bottom onClick={() => router.push('/contact-us', { scroll: false })} extraClass='yellow_btn_scene4' textColor='white' bgColor="yellow-opaque" bgArrowColor='white' arrowColor='yellow'>Get a free quote</Bottom>
                    </div>
                    <div className="inferior_box">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img loading="lazy" src="/images/product/product-palm/million_customers.png" alt="customers" />
                        <Text fontSize='XXS' color='gray'>Customers around the world</Text>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ImageSequence;


const loadImagesAndDrawFirstFrame = async ({
    canvas,
    imageSrcs,
    imageWidth,
    imageHeight,
    onProgress
}: {
    canvas: HTMLCanvasElement;
    imageSrcs: string[];
    imageWidth: number;
    imageHeight: number;
    onProgress: () => void;
}): Promise<HTMLImageElement[]> => {
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    return new Promise<HTMLImageElement[]>((resolve, reject) => {
        const onImageLoad = (index: number, img: HTMLImageElement) => {
            if (index === 0) {
                const context = canvas.getContext('2d', { alpha: true });
                if (context) {
                    render(context, canvas, img);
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


// La función 'render' se mantiene exactamente igual, ¡está perfecta!
const render = (
    renderingContext: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    image: HTMLImageElement,
) => {
    if (!renderingContext || !canvas || !image) return;

    // Usamos las dimensiones intrínsecas de la imagen para calcular el aspect ratio
    const imageAspect = image.naturalWidth / image.naturalHeight;
    const canvasAspect = canvas.width / canvas.height;

    let renderWidth, renderHeight

    // Lógica para que la imagen cubra el canvas (cover)
    if (canvasAspect > imageAspect) {
        renderWidth = canvas.width;
        renderHeight = canvas.width / imageAspect;
    } else {
        renderHeight = canvas.height;
        renderWidth = canvas.height * imageAspect;
    }

    const offsetX = (canvas.width - renderWidth) / 2;
    const offsetY = (canvas.height - renderHeight) / 2;
    //renderingContext.drawImage(image, offsetX, offsetY, renderWidth, renderHeight);

    renderingContext.clearRect(0, 0, canvas.width, canvas.height);
    renderingContext.drawImage(image, offsetX, offsetY, renderWidth, renderHeight);

};