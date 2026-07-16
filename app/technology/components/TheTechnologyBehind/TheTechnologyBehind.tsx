import Bottom from "@/app/components/shared_components/Bottom/Bottom"
import Text from "@/app/components/shared_components/Text/Text"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"

import { Elastic } from 'gsap';
//import { useDebouncedValue, useViewportSize } from "@mantine/hooks"
import "./styles.css"
import Link from "next/link"

//gsap.registerPlugin(DrawSVGPlugin);

const TheTechnologyBehind = () => {

    const containerRef = useRef(null)
    const drawSvgAnimation = useRef(null)

    useGSAP(() => {
        if (!drawSvgAnimation.current) return;

        // Se declara matchMedia fuera del timeout para que esté disponible en la función de limpieza.
        const matchMedia = gsap.matchMedia();

        // Se agrega un setTimeout para retrasar la creación de la animación.
        // Esto ayuda a evitar condiciones de carrera durante el renderizado inicial.
        const timeoutId = setTimeout(() => {
            matchMedia.add({
                // Condición específica para pantallas de 520px-775px de ancho y 480px-550px de alto
                specificViewport:
                    "(min-width: 520px) and (max-width: 775px) and (min-height: 480px) and (max-height: 550px)",
                // Condición para pantallas de escritorio
                isDesktop: "(min-width: 1024px)",
                // Condición para pantallas móviles
                isMobile: "(max-width: 1023px)",
            }, (context) => {

                // Se desestructuran las condiciones para saber cuál está activa
                //@ts-expect-error dev
                const { isDesktop, specificViewport } = context.conditions;

                if (isDesktop) {
                    // --- ANIMACIONES DE ESCRITORIO ---

                    // Primera línea de tiempo para la primera sección
                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: ".draw_svg_container",
                            start: "-30% top",
                            end: "top 15%",
                            scrub: 1,
                            id: "first-path",
                        }
                    });
                    tl.from(".header_section", { y: "-20%", opacity: 0, duration: 0.01 })
                        .from(".first_show", { y: "-20%", opacity: 0, duration: 0.005 }, '<75%')
                        .from(".first_hollow_circle", { opacity: 0, rotate: 270, duration: 0.005 })
                        .from("#mask-stroke", { drawSVG: "0%", duration: 0.035 }, '<50%')
                        .from(".first_full_circle", { opacity: 0, duration: 0.0075, scale: 0, ease: Elastic.easeOut.config(1.1, 0.3) }, '<25%')
                        .from(".first_box", { opacity: 0, y: -20, duration: 0.005 });

                    // Segunda línea de tiempo
                    const tl2 = gsap.timeline({
                        scrollTrigger: {
                            trigger: ".draw_svg_container",
                            start: "top 16%",
                            end: "-60% top",
                            endTrigger: ".second_phase",
                            scrub: 1,
                            id: "second-path",
                        }
                    });
                    tl2.from("#mask-stroke2", { drawSVG: "0%", duration: 0.002 })
                        .from(".after_vertica_path", { y: -20, opacity: 0, duration: 0.0035 })
                        .from(".second_box", { opacity: 0, y: -20, duration: 0.004 }, '<50%')
                        .from("#mask-stroke3", { drawSVG: "0%", duration: 0.004 }, '<50%');

                    // Tercera línea de tiempo
                    const tl3 = gsap.timeline({
                        scrollTrigger: {
                            trigger: ".second_phase",
                            start: "-70% top",
                            end: "bottom bottom",
                            scrub: 1,
                            id: "third-path",
                        }
                    });
                    tl3.from(".second_show", { y: "-20%", opacity: 0, duration: 0.0035 })
                        .from(".second_hollow_circle", { opacity: 0, rotate: 270, duration: 0.005 })
                        .from("#mask-stroke4", { drawSVG: "0%", duration: 0.0035 }, '<50%')
                        .from(".second_full_circle", { opacity: 0, duration: 0.0075, scale: 0, ease: Elastic.easeOut.config(1.1, 0.3) }, '<25%')
                        .from(".third_box", { opacity: 0, y: -20, duration: 0.005 })
                        .from("#mask-stroke5", { drawSVG: "0%", duration: 0.0035 })
                        .from(".simpler_box", { y: -20, opacity: 0, duration: 0.0035 })
                        .from(".last_box", { opacity: 0, y: -20, duration: 0.005 })
                        .from(".animate_btn_technology", { opacity: 0, y: -20, duration: 0.0035 });

                    return () => {
                        tl.kill()
                        tl2.kill()
                        tl3.kill()
                    }
                }
                else if (specificViewport) {
                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: ".draw_svg_container",
                            start: "-15% top",
                            end: "bottom bottom",
                            scrub: 1,
                            id: "first-path-mobile-specific",
                        },
                    });

                    tl.to({ defaults: { ease: "none" }, }, { duration: 0.0125 })
                        .from("#mask-stroke2-mobile", { drawSVG: "0%", duration: 0.002 }, '<50%')
                        .from(".first_box", { opacity: 0, y: -20, duration: 0.005 })
                        .from("#mask-stroke2", { drawSVG: "0%", duration: 0.002 }, '<50%')
                        .from(".after_vertica_path", { y: -20, opacity: 0, duration: 0.0035 })
                        .from(".second_box", { opacity: 0, y: -20, duration: 0.004 })
                        .from("#mask-stroke3-mobile", { drawSVG: "0%", duration: 0.002 })
                        .from(".second_show", { y: "-20%", opacity: 0, duration: 0.0035 })
                        .from("#mask-stroke4-mobile", { drawSVG: "0%", duration: 0.002 })
                        .from(".third_full_circle", { opacity: 0, duration: 0.0075, scale: 0, ease: Elastic.easeOut.config(1.1, 0.3) }, '<25%')
                        .from(".third_box", { opacity: 0, y: -20, duration: 0.005 })
                        .from("#mask-stroke5", { drawSVG: "0%", duration: 0.0035 })
                        .from(".simpler_box", { y: -20, opacity: 0, duration: 0.0035 })
                        .from("#mask-stroke5-mobile", { drawSVG: "0%", duration: 0.002 }, '<50%')
                        .from(".last_box", { opacity: 0, y: -20, duration: 0.005 })
                        .from(".animate_btn_technology", { opacity: 0, y: -20, duration: 0.0035 }, '<30%');

                    return () => {
                        tl.kill();
                    };

                } else {
                    const tlmobile = gsap.timeline({
                        scrollTrigger: {
                            trigger: ".draw_svg_container",
                            start: "-15% top",
                            end: "bottom bottom",
                            scrub: 1,
                            id: "first-path-mobile",
                        }
                    });

                    tlmobile.from(".first_show", { y: "-20%", opacity: 0, duration: 0.005 })
                        .from("#mask-stroke2-mobile", { drawSVG: "0%", duration: 0.002 }, '<50%')
                        .from(".first_box", { opacity: 0, y: -20, duration: 0.005 })
                        .from("#mask-stroke2", { drawSVG: "0%", duration: 0.002 }, '<50%')
                        .from(".after_vertica_path", { y: -20, opacity: 0, duration: 0.0035 })
                        .from(".second_box", { opacity: 0, y: -20, duration: 0.004 })
                        .from("#mask-stroke3-mobile", { drawSVG: "0%", duration: 0.002 })
                        .from(".second_show", { y: "-20%", opacity: 0, duration: 0.0035 })
                        .from("#mask-stroke4-mobile", { drawSVG: "0%", duration: 0.002 })
                        .from(".third_full_circle", { opacity: 0, duration: 0.0075, scale: 0, ease: Elastic.easeOut.config(1.1, 0.3) }, '<25%')
                        .from(".third_box", { opacity: 0, y: -20, duration: 0.005 })
                        .from("#mask-stroke5", { drawSVG: "0%", duration: 0.0035 })
                        .from(".simpler_box", { y: -20, opacity: 0, duration: 0.0035 })
                        .from("#mask-stroke5-mobile", { drawSVG: "0%", duration: 0.002 }, '<50%')
                        .from(".last_box", { opacity: 0, y: -20, duration: 0.005 })
                        .from(".animate_btn_technology", { opacity: 0, y: -20, duration: 0.0035 }, '<30%');

                    return () => {
                        tlmobile?.kill();
                    };
                }
            });

        }, 100); // Retardo de 100ms para evitar el flasheo

        // La función de limpieza se encarga de revertir las animaciones y limpiar el timeout.
        return () => {
            clearTimeout(timeoutId);
            matchMedia.revert();
        };

    }, {
        scope: containerRef,
        dependencies: [],
        revertOnUpdate: true // Esencial para que las animaciones se reviertan al cambiar el tamaño de la ventana
    });


  return (
    <section ref={containerRef} className="the_technology_behind">
        <Text extraClass="header_section" variant="h2" color="yellow" fontSize="L">The Technology Behind Synthetic<br/> Thatch Roofing & Synthetic Bamboo</Text>
        <div ref={drawSvgAnimation} className="draw_svg_container">
            <div className="first_phase">
                <Text extraClass="first_show" color={"yellow"} fontSize="M">Delivering an<br/> Authentic Look</Text>
                <svg className="vertical-path only-mobilex" viewBox="0 0 2 96" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <mask maskUnits="userSpaceOnUse" id="stroke-mask2-mobile">
                            <path id="mask-stroke2-mobile"  fill="none" d="M1 0L0.999996 96" stroke="#ffffff" strokeWidth="2" />
                        </mask>
                    </defs>
                    <path id="stroke2-mobile" fill="none" mask="url(#stroke-mask2-mobile)"  d="M1 0L0.999996 96" stroke="#8D7337" strokeWidth="2" strokeDasharray="8 8"/>
                </svg>
                <div className="svg_horizontal_container">
                    <svg className="first_hollow_circle" viewBox="0 0 105 105" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <mask id="path-1-inside-1_344_1060" fill="white">
                        <path d="M90.3664 59.1035C91.3708 53.3856 91.0694 47.5146 89.4847 41.9296C87.9 36.3446 85.073 31.1902 81.2151 26.8519C77.3573 22.5136 72.5685 19.1038 67.2069 16.8774C61.8453 14.651 56.0497 13.6657 50.2536 13.9952C44.4575 14.3247 38.8109 15.9605 33.7362 18.7802C28.6615 21.5998 24.29 25.5304 20.9486 30.278C17.6073 35.0255 15.3827 40.4671 14.4411 46.1957C13.4996 51.9243 13.8655 57.7916 15.5114 63.3589L16.8858 62.9525C15.3011 57.5925 14.9488 51.9435 15.8554 46.4281C16.7619 40.9127 18.9037 35.6737 22.1207 31.1028C25.3376 26.532 29.5464 22.7477 34.4323 20.033C39.3181 17.3182 44.7546 15.7434 50.335 15.4261C55.9154 15.1089 61.4952 16.0575 66.6573 18.201C71.8193 20.3445 76.4299 23.6275 80.1441 27.8043C83.8584 31.9811 86.5802 36.9437 88.1059 42.3208C89.6316 47.6979 89.9218 53.3504 88.9548 58.8555L90.3664 59.1035Z"/>
                        </mask>
                        <path d="M90.3664 59.1035C91.3708 53.3856 91.0694 47.5146 89.4847 41.9296C87.9 36.3446 85.073 31.1902 81.2151 26.8519C77.3573 22.5136 72.5685 19.1038 67.2069 16.8774C61.8453 14.651 56.0497 13.6657 50.2536 13.9952C44.4575 14.3247 38.8109 15.9605 33.7362 18.7802C28.6615 21.5998 24.29 25.5304 20.9486 30.278C17.6073 35.0255 15.3827 40.4671 14.4411 46.1957C13.4996 51.9243 13.8655 57.7916 15.5114 63.3589L16.8858 62.9525C15.3011 57.5925 14.9488 51.9435 15.8554 46.4281C16.7619 40.9127 18.9037 35.6737 22.1207 31.1028C25.3376 26.532 29.5464 22.7477 34.4323 20.033C39.3181 17.3182 44.7546 15.7434 50.335 15.4261C55.9154 15.1089 61.4952 16.0575 66.6573 18.201C71.8193 20.3445 76.4299 23.6275 80.1441 27.8043C83.8584 31.9811 86.5802 36.9437 88.1059 42.3208C89.6316 47.6979 89.9218 53.3504 88.9548 58.8555L90.3664 59.1035Z" stroke="#8D7337" strokeWidth="4" mask="url(#path-1-inside-1_344_1060)"/>
                        <mask id="path-2-inside-2_344_1060" fill="white">
                        <path d="M86.003 71.3197C82.8148 76.9878 78.243 81.7562 72.7141 85.1801C67.1851 88.6039 60.8791 90.5718 54.3842 90.9001C47.8892 91.2284 41.4169 89.9064 35.5709 87.0575C29.7248 84.2086 24.6956 79.9255 20.9521 74.6078L22.124 73.7828C25.7282 78.9026 30.5703 83.0263 36.1987 85.7691C41.8272 88.512 48.0586 89.7848 54.3118 89.4687C60.565 89.1526 66.6364 87.258 71.9595 83.9616C77.2827 80.6651 81.6843 76.0743 84.7539 70.6171L86.003 71.3197Z"/>
                        </mask>
                        <path d="M86.003 71.3197C82.8148 76.9878 78.243 81.7562 72.7141 85.1801C67.1851 88.6039 60.8791 90.5718 54.3842 90.9001C47.8892 91.2284 41.4169 89.9064 35.5709 87.0575C29.7248 84.2086 24.6956 79.9255 20.9521 74.6078L22.124 73.7828C25.7282 78.9026 30.5703 83.0263 36.1987 85.7691C41.8272 88.512 48.0586 89.7848 54.3118 89.4687C60.565 89.1526 66.6364 87.258 71.9595 83.9616C77.2827 80.6651 81.6843 76.0743 84.7539 70.6171L86.003 71.3197Z" stroke="#8D7337" strokeWidth="4" mask="url(#path-2-inside-2_344_1060)"/>
                        <circle cx="7.22023" cy="7.22023" r="7.22023" transform="matrix(0.7337 0.679474 0.679474 -0.7337 42.2363 52.8328)" fill="#8D7337"/>
                        <path d="M66.8983 35.0264C64.4118 32.9599 61.5153 31.4443 58.4 30.5795L58.1673 31.4177C61.1641 32.2496 63.9504 33.7075 66.3423 35.6954L66.8983 35.0264Z" fill="#8D7337"/>
                        <path d="M31.8437 42.3662C30.3951 45.2566 29.576 48.4214 29.4404 51.6517L30.3095 51.6882C30.44 48.5808 31.2279 45.5364 32.6214 42.756L31.8437 42.3662Z" fill="#8D7337"/>
                        <path d="M39.5152 71.5766C42.1972 73.3823 45.2316 74.5986 48.4181 75.1453L48.5652 74.2879C45.4999 73.762 42.581 72.592 40.0011 70.855L39.5152 71.5766Z" fill="#8D7337"/>
                        <path d="M71.3096 65.2914C73.1028 62.6011 74.305 59.5611 74.8369 56.372L73.9789 56.2289C73.4672 59.2967 72.3107 62.221 70.5858 64.8089L71.3096 65.2914Z" fill="#8D7337"/>
                    </svg>
                    <svg className="path_svg first_path"  viewBox="0 0 496 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <mask maskUnits="userSpaceOnUse" id="stroke-mask">
                                <path id="mask-stroke"  fill="none" d="M0 1L496 1" stroke="#ffffff" strokeWidth="2" />
                            </mask>
                        </defs>
                        <path id="stroke" fill="none"  mask="url(#stroke-mask)" d="M0 1L496 1" stroke="#8D7337" strokeWidth="2" strokeDasharray="8 8"/>
                    </svg> 

                    <svg className="first_full_circle" viewBox="0 0 164 164" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="82" cy="82" r="82" fill="#8D7337" fillOpacity="0.02"/>
                        <circle cx="82" cy="82" r="62" fill="#8D7337" fillOpacity="0.07"/>
                        <circle cx="82" cy="82" r="32" fill="#8D7337"/>
                    </svg>
                </div>
                <div className="tech_box">
                    <div className="mini_box first_box ">
                        <Text extraClass="on_of_the_largest yellow_on_mobile" fontSize="XS">
                            <b>One of the largest downsides</b> to early iterations of synthetic roofing materials was that they lacked the look and feel of their natural counterparts
                        </Text>
                        <div className="images_container">
                            <img className="image_1" src="/images/technology/the_technology_behind/1.webp" alt="The Technology Behind Synthetic Thatch Roofing & Synthetic Bamboo Image 1" />
                            <img className="image_2" src="/images/technology/the_technology_behind/2.webp" alt="The Technology Behind Synthetic Thatch Roofing & Synthetic Bamboo Image 2" />
                        </div>
                    </div>
                    <svg className="vertical-path" viewBox="0 0 2 96" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <mask maskUnits="userSpaceOnUse" id="stroke-mask2">
                                <path id="mask-stroke2"  fill="none" d="M1 0L0.999996 96" stroke="#ffffff" strokeWidth="2" />
                            </mask>
                        </defs>
                     <path id="stroke2" fill="none" mask="url(#stroke-mask2)"  d="M1 0L0.999996 96" stroke="#8D7337" strokeWidth="2" strokeDasharray="8 8"/>
                    </svg>
                    <Text extraClass="after_vertica_path yellow_on_mobile" fontSize="XS" > 
                        Today,<b> special molds</b> and <b>color methods</b> allow substrates like HDPE to deliver an authentic look that’s nearly impossible to distinguish from <b>the natural version.</b> 
                    </Text>
                    <div className="mini_box second_box brown_card">
                        <img className="image_3" src="/images/technology/the_technology_behind/3.webp" alt="The Technology Behind Synthetic Thatch Roofing & Synthetic Bamboo Image 3" />
                        <div className="text_div">
                            <Text extraClass="advanced_in" color="white" fontSize="XS">
                                Advances in UV protection for materials 
                            </Text>
                            <Text color="white" >
                                This advances have also made synthetic roofing a more acceptable solution. Now, exposure to prolonged sunlight will cause less discoloration and <b>keep its like-new look for many years.</b>
                            </Text>
                        </div>

                    </div>
                    <svg className="vertical-path only-mobilex" viewBox="0 0 2 96" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <mask maskUnits="userSpaceOnUse" id="stroke-mask3-mobile">
                                <path id="mask-stroke3-mobile"  fill="none" d="M1 0L0.999996 96" stroke="#ffffff" strokeWidth="2" />
                            </mask>
                        </defs>
                        <path id="stroke3-mobile" fill="none" mask="url(#stroke-mask3-mobile)"  d="M1 0L0.999996 96" stroke="#8D7337" strokeWidth="2" strokeDasharray="8 8"/>
                    </svg>
                </div>
            </div>

            <svg className="curve_path"  viewBox="0 0 1171 362" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <mask maskUnits="userSpaceOnUse" id="stroke-mask3">
                        <path id="mask-stroke3"  fill="none" d="M1169.5 0.5V0.5C1169.5 104.33 1085.33 188.5 981.5 188.5H174C78.4547 188.5 1 265.955 1 361.5V361.5" stroke="#8D7337" strokeWidth="2" />
                    </mask>
                </defs>
                 <path id="stroke3" fill="none" mask="url(#stroke-mask3)"  d="M1169.5 0.5V0.5C1169.5 104.33 1085.33 188.5 981.5 188.5H174C78.4547 188.5 1 265.955 1 361.5V361.5" stroke="#8D7337" strokeWidth="2" strokeDasharray="8 8"/>
            </svg>

            <div className="second_phase">
                <Text extraClass="second_show" color="yellow" fontSize="M">High-Quality <br className="hide_mobile"/> Durable<br className="only-mobilex"/> Synthetic<br className="hide_mobile"/>Roofing</Text>
                <svg className="vertical-path only-mobilex" viewBox="0 0 2 96" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <mask maskUnits="userSpaceOnUse" id="stroke-mask4-mobile">
                            <path id="mask-stroke4-mobile"  fill="none" d="M1 0L0.999996 96" stroke="#ffffff" strokeWidth="2" />
                        </mask>
                    </defs>
                    <path id="stroke4-mobile" fill="none" mask="url(#stroke-mask4-mobile)"  d="M1 0L0.999996 96" stroke="#8D7337" strokeWidth="2" strokeDasharray="8 8"/>
                </svg>
                <div className="svg_horizontal_container">
                    <svg className="second_hollow_circle" width="105" height="105" viewBox="0 0 105 105" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <mask id="path-1-inside-1_344_1060" fill="white">
                        <path d="M90.3664 59.1035C91.3708 53.3856 91.0694 47.5146 89.4847 41.9296C87.9 36.3446 85.073 31.1902 81.2151 26.8519C77.3573 22.5136 72.5685 19.1038 67.2069 16.8774C61.8453 14.651 56.0497 13.6657 50.2536 13.9952C44.4575 14.3247 38.8109 15.9605 33.7362 18.7802C28.6615 21.5998 24.29 25.5304 20.9486 30.278C17.6073 35.0255 15.3827 40.4671 14.4411 46.1957C13.4996 51.9243 13.8655 57.7916 15.5114 63.3589L16.8858 62.9525C15.3011 57.5925 14.9488 51.9435 15.8554 46.4281C16.7619 40.9127 18.9037 35.6737 22.1207 31.1028C25.3376 26.532 29.5464 22.7477 34.4323 20.033C39.3181 17.3182 44.7546 15.7434 50.335 15.4261C55.9154 15.1089 61.4952 16.0575 66.6573 18.201C71.8193 20.3445 76.4299 23.6275 80.1441 27.8043C83.8584 31.9811 86.5802 36.9437 88.1059 42.3208C89.6316 47.6979 89.9218 53.3504 88.9548 58.8555L90.3664 59.1035Z"/>
                        </mask>
                        <path d="M90.3664 59.1035C91.3708 53.3856 91.0694 47.5146 89.4847 41.9296C87.9 36.3446 85.073 31.1902 81.2151 26.8519C77.3573 22.5136 72.5685 19.1038 67.2069 16.8774C61.8453 14.651 56.0497 13.6657 50.2536 13.9952C44.4575 14.3247 38.8109 15.9605 33.7362 18.7802C28.6615 21.5998 24.29 25.5304 20.9486 30.278C17.6073 35.0255 15.3827 40.4671 14.4411 46.1957C13.4996 51.9243 13.8655 57.7916 15.5114 63.3589L16.8858 62.9525C15.3011 57.5925 14.9488 51.9435 15.8554 46.4281C16.7619 40.9127 18.9037 35.6737 22.1207 31.1028C25.3376 26.532 29.5464 22.7477 34.4323 20.033C39.3181 17.3182 44.7546 15.7434 50.335 15.4261C55.9154 15.1089 61.4952 16.0575 66.6573 18.201C71.8193 20.3445 76.4299 23.6275 80.1441 27.8043C83.8584 31.9811 86.5802 36.9437 88.1059 42.3208C89.6316 47.6979 89.9218 53.3504 88.9548 58.8555L90.3664 59.1035Z" stroke="#8D7337" strokeWidth="4" mask="url(#path-1-inside-1_344_1060)"/>
                        <mask id="path-2-inside-2_344_1060" fill="white">
                        <path d="M86.003 71.3197C82.8148 76.9878 78.243 81.7562 72.7141 85.1801C67.1851 88.6039 60.8791 90.5718 54.3842 90.9001C47.8892 91.2284 41.4169 89.9064 35.5709 87.0575C29.7248 84.2086 24.6956 79.9255 20.9521 74.6078L22.124 73.7828C25.7282 78.9026 30.5703 83.0263 36.1987 85.7691C41.8272 88.512 48.0586 89.7848 54.3118 89.4687C60.565 89.1526 66.6364 87.258 71.9595 83.9616C77.2827 80.6651 81.6843 76.0743 84.7539 70.6171L86.003 71.3197Z"/>
                        </mask>
                        <path d="M86.003 71.3197C82.8148 76.9878 78.243 81.7562 72.7141 85.1801C67.1851 88.6039 60.8791 90.5718 54.3842 90.9001C47.8892 91.2284 41.4169 89.9064 35.5709 87.0575C29.7248 84.2086 24.6956 79.9255 20.9521 74.6078L22.124 73.7828C25.7282 78.9026 30.5703 83.0263 36.1987 85.7691C41.8272 88.512 48.0586 89.7848 54.3118 89.4687C60.565 89.1526 66.6364 87.258 71.9595 83.9616C77.2827 80.6651 81.6843 76.0743 84.7539 70.6171L86.003 71.3197Z" stroke="#8D7337" strokeWidth="4" mask="url(#path-2-inside-2_344_1060)"/>
                        <circle cx="7.22023" cy="7.22023" r="7.22023" transform="matrix(0.7337 0.679474 0.679474 -0.7337 42.2363 52.8328)" fill="#8D7337"/>
                        <path d="M66.8983 35.0264C64.4118 32.9599 61.5153 31.4443 58.4 30.5795L58.1673 31.4177C61.1641 32.2496 63.9504 33.7075 66.3423 35.6954L66.8983 35.0264Z" fill="#8D7337"/>
                        <path d="M31.8437 42.3662C30.3951 45.2566 29.576 48.4214 29.4404 51.6517L30.3095 51.6882C30.44 48.5808 31.2279 45.5364 32.6214 42.756L31.8437 42.3662Z" fill="#8D7337"/>
                        <path d="M39.5152 71.5766C42.1972 73.3823 45.2316 74.5986 48.4181 75.1453L48.5652 74.2879C45.4999 73.762 42.581 72.592 40.0011 70.855L39.5152 71.5766Z" fill="#8D7337"/>
                        <path d="M71.3096 65.2914C73.1028 62.6011 74.305 59.5611 74.8369 56.372L73.9789 56.2289C73.4672 59.2967 72.3107 62.221 70.5858 64.8089L71.3096 65.2914Z" fill="#8D7337"/>
                    </svg>
                    <svg className="path_svg second_path"  viewBox="0 0 433 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <mask maskUnits="userSpaceOnUse" id="stroke-mask4">
                                <path id="mask-stroke4"  fill="none" d="M0 1L433 0.999962" stroke="#8D7337" strokeWidth="2" />
                            </mask>
                        </defs>                        
                        <path id="stroke4" fill="none" mask="url(#stroke-mask4)" d="M0 1L433 0.999962" stroke="#8D7337" strokeWidth="2" strokeDasharray="8 8"/>
                    </svg>

                    <svg className="second_full_circle" /*width="164" height="164"*/ viewBox="0 0 164 164" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="82" cy="82" r="82" fill="#8D7337" fillOpacity="0.02"/>
                        <circle cx="82" cy="82" r="62" fill="#8D7337" fillOpacity="0.07"/>
                        <circle cx="82" cy="82" r="32" fill="#8D7337"/>
                    </svg>  
                </div>
 
                <div className="tech_box second_tech_box">
                    <div className="mini_box third_box brown_card">
                        <div className="center_container">
                            <svg className="third_full_circle only_mobilex"  viewBox="0 0 164 164" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="82" cy="82" r="82" fill="rgba(198, 196, 170, 1)" fillOpacity="0.02"/>
                                <circle cx="82" cy="82" r="62" fill="rgba(198, 196, 170, 1)" fillOpacity="0.07"/>
                                <circle cx="82" cy="82" r="32" fill="rgba(198, 196, 170, 1)"/>
                            </svg> 
                        </div>
 
                        <div className="images_container">
                            <img className="image_4" src="/images/technology/the_technology_behind/4.webp" alt="The Technology Behind Synthetic Thatch Roofing & Synthetic Bamboo Image 4" />
                            <img className="image_5" src="/images/technology/the_technology_behind/5.webp" alt="The Technology Behind Synthetic Thatch Roofing & Synthetic Bamboo Image 5" />
                        </div>
                        <div className="text_div">
                            <Text color="white" fontSize="S">
                            As a key component in any structure, your roof needs to withstand all manner of weather conditions
                            </Text>
                        </div>
                   </div>   
                    <svg className="vertical-path" viewBox="0 0 2 96" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <mask maskUnits="userSpaceOnUse" id="stroke-mask5">
                                <path id="mask-stroke5"  fill="none" d="M1 0L0.999996 96" stroke="#ffffff" strokeWidth="2" />
                            </mask>
                        </defs>
                     <path id="stroke5" fill="none" mask="url(#stroke-mask5)"  d="M1 0L0.999996 96" stroke="#8D7337" strokeWidth="2" strokeDasharray="8 8"/>
                    </svg> 
                    <div className="mini_box simpler_box">
                        <Text extraClass="additionally yellow_on_mobile">
                            Additionally, the technology <b>behind synthetic roofing materials allows for better fire resistance than natural materials.</b> It is better for the environment since you no longer need to damage land to harvest materials.
                        </Text>
                    </div>
                    <svg className="vertical-path only-mobilex" viewBox="0 0 2 96" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <mask maskUnits="userSpaceOnUse" id="stroke-mask5-mobile">
                                <path id="mask-stroke5-mobile"  fill="none" d="M1 0L0.999996 96" stroke="#ffffff" strokeWidth="2" />
                            </mask>
                        </defs>
                        <path id="stroke5-mobile" fill="none" mask="url(#stroke-mask5-mobile)"  d="M1 0L0.999996 96" stroke="#8D7337" strokeWidth="2" strokeDasharray="8 8"/>
                    </svg>
                    <div className="mini_box last_box brown_card">
                        <img className="image_pests" src="/images/technology/the_technology_behind/pests.png" alt="pests icon" />
                        <div className="text_div">
                            <Text color="white" extraClass="header_last_box" fontSize="L">About Pests</Text>
                            <Text color="white" extraClass="text_last_box" fontWeight="bold">
                                Pests <span>are also much more attracted to natural roofing materials,</span> while synthetic roofing materials are naturally resistant to termites and other pests.
                            </Text>
                        </div>
                    </div>
                    <div className="animate_btn_technology">
                        <Bottom  bgColor="black" textColor="white" bgArrowColor="yellow" arrowColor="white" ><Link href={"/contact-us"} scroll={false} >Get synthetic thatch roofing</Link></Bottom>

                    </div>
                </div>   
    
            </div>
        </div>
    </section>
  )
}

export default TheTechnologyBehind